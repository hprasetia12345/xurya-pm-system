#!/bin/bash

# Database Backup Script for Xurya PM
# This script creates automatic database backups to .sql files

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"
BACKUP_DIR="$PROJECT_ROOT/infrastructure/backups"
LOG_FILE="$BACKUP_DIR/backup.log"
CONFIG_FILE="$PROJECT_ROOT/.env"

# Create backup directory if it doesn't exist
mkdir -p "$BACKUP_DIR"

# Load environment variables
if [ -f "$CONFIG_FILE" ]; then
    export $(grep -v '^#' "$CONFIG_FILE" | xargs)
else
    echo "Error: .env file not found at $CONFIG_FILE"
    exit 1
fi

# Function to log messages
log_message() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $1" | tee -a "$LOG_FILE"
}

# Function to check database connection
check_db_connection() {
    local db_host=$1
    local db_port=$2
    local db_name=$3
    local db_user=$4
    local db_pass=$5
    
    mysql -h"$db_host" -P"$db_port" -u"$db_user" -p"$db_pass" -e "USE $db_name; SELECT 1;" >/dev/null 2>&1
    return $?
}

# Function to create database backup
create_backup() {
    local db_host=$1
    local db_port=$2
    local db_name=$3
    local db_user=$4
    local db_pass=$5
    local backup_type=$6
    
    local timestamp=$(date '+%Y%m%d_%H%M%S')
    local backup_file="$BACKUP_DIR/${db_name}_${backup_type}_${timestamp}.sql"
    local compressed_file="$backup_file.gz"
    
    log_message "Starting $backup_type backup for database: $db_name"
    
    # Check database connection
    if ! check_db_connection "$db_host" "$db_port" "$db_name" "$db_user" "$db_pass"; then
        log_message "Error: Cannot connect to database $db_name on $db_host:$db_port"
        return 1
    fi
    
    # Create backup
    log_message "Creating backup file: $backup_file"
    
    if mysqldump -h"$db_host" -P"$db_port" -u"$db_user" -p"$db_pass" \
        --single-transaction \
        --routines \
        --triggers \
        --events \
        --hex-blob \
        --default-character-set=utf8mb4 \
        --complete-insert \
        --extended-insert \
        --quick \
        --lock-tables=false \
        "$db_name" > "$backup_file" 2>> "$LOG_FILE"; then
        
        # Compress backup
        gzip "$backup_file"
        
        # Get file size
        local file_size=$(du -h "$compressed_file" | cut -f1)
        
        log_message "Backup completed successfully: $compressed_file (Size: $file_size)"
        
        # Create backup info file
        local info_file="${backup_file%.sql}.info"
        cat > "$info_file" << EOF
Backup Information
==================
Database: $db_name
Host: $db_host:$db_port
Type: $backup_type
Date: $(date '+%Y-%m-%d %H:%M:%S')
File: $(basename "$compressed_file")
Size: $file_size
Tables: $(mysql -h"$db_host" -P"$db_port" -u"$db_user" -p"$db_pass" -e "USE $db_name; SHOW TABLES;" | wc -l)
EOF
        
        return 0
    else
        log_message "Error: Backup failed for database: $db_name"
        # Remove partial backup file
        [ -f "$backup_file" ] && rm "$backup_file"
        return 1
    fi
}

# Function to clean old backups
cleanup_old_backups() {
    local days_to_keep=${BACKUP_RETENTION_DAYS:-30}
    
    log_message "Cleaning up backups older than $days_to_keep days"
    
    # Remove old backup files
    find "$BACKUP_DIR" -name "*.sql.gz" -mtime +$days_to_keep -delete
    find "$BACKUP_DIR" -name "*.info" -mtime +$days_to_keep -delete
    
    # Remove empty directories
    find "$BACKUP_DIR" -type d -empty -delete
    
    log_message "Cleanup completed"
}

# Function to verify backup integrity
verify_backup() {
    local backup_file=$1
    
    if [ -f "$backup_file" ]; then
        # Test gzip integrity
        if gzip -t "$backup_file" 2>/dev/null; then
            log_message "Backup integrity verified: $(basename "$backup_file")"
            return 0
        else
            log_message "Error: Backup integrity check failed: $(basename "$backup_file")"
            return 1
        fi
    else
        log_message "Error: Backup file not found: $backup_file"
        return 1
    fi
}

# Main backup function
perform_backup() {
    local backup_type=${1:-"scheduled"}
    
    log_message "Starting database backup process (Type: $backup_type)"
    
    # Backup local database (XAMPP)
    if [ ! -z "$DB_HOST_LOCAL" ] && [ ! -z "$DB_NAME_LOCAL" ]; then
        log_message "Backing up local database (XAMPP)"
        if create_backup "$DB_HOST_LOCAL" "$DB_PORT_LOCAL" "$DB_NAME_LOCAL" "$DB_USER_LOCAL" "$DB_PASSWORD_LOCAL" "local"; then
            local local_backup=$(ls -t "$BACKUP_DIR"/${DB_NAME_LOCAL}_local_*.sql.gz | head -1)
            verify_backup "$local_backup"
        fi
    fi
    
    # Backup production database (if configured)
    if [ ! -z "$DB_HOST_PROD" ] && [ ! -z "$DB_NAME_PROD" ]; then
        log_message "Backing up production database"
        if create_backup "$DB_HOST_PROD" "$DB_PORT_PROD" "$DB_NAME_PROD" "$DB_USER_PROD" "$DB_PASSWORD_PROD" "production"; then
            local prod_backup=$(ls -t "$BACKUP_DIR"/${DB_NAME_PROD}_production_*.sql.gz | head -1)
            verify_backup "$prod_backup"
        fi
    fi
    
    # Backup staging database (if configured)
    if [ ! -z "$DB_HOST_STAGING" ] && [ ! -z "$DB_NAME_STAGING" ]; then
        log_message "Backing up staging database"
        if create_backup "$DB_HOST_STAGING" "$DB_PORT_STAGING" "$DB_NAME_STAGING" "$DB_USER_STAGING" "$DB_PASSWORD_STAGING" "staging"; then
            local staging_backup=$(ls -t "$BACKUP_DIR"/${DB_NAME_STAGING}_staging_*.sql.gz | head -1)
            verify_backup "$staging_backup"
        fi
    fi
    
    # Clean old backups
    cleanup_old_backups
    
    log_message "Database backup process completed"
}

# Function to restore database from backup
restore_database() {
    local backup_file=$1
    local target_host=$2
    local target_port=$3
    local target_name=$4
    local target_user=$5
    local target_pass=$6
    
    if [ ! -f "$backup_file" ]; then
        log_message "Error: Backup file not found: $backup_file"
        return 1
    fi
    
    log_message "Restoring database from: $backup_file"
    
    # Check if backup is compressed
    if [[ "$backup_file" == *.gz ]]; then
        # Decompress and restore
        if gunzip -c "$backup_file" | mysql -h"$target_host" -P"$target_port" -u"$target_user" -p"$target_pass" "$target_name"; then
            log_message "Database restored successfully from: $(basename "$backup_file")"
            return 0
        else
            log_message "Error: Database restore failed from: $(basename "$backup_file")"
            return 1
        fi
    else
        # Direct restore
        if mysql -h"$target_host" -P"$target_port" -u"$target_user" -p"$target_pass" "$target_name" < "$backup_file"; then
            log_message "Database restored successfully from: $(basename "$backup_file")"
            return 0
        else
            log_message "Error: Database restore failed from: $(basename "$backup_file")"
            return 1
        fi
    fi
}

# Function to list available backups
list_backups() {
    echo "Available Backups:"
    echo "=================="
    find "$BACKUP_DIR" -name "*.sql.gz" -exec ls -lh {} \; | while read line; do
        echo "$line"
        # Show info file if available
        local info_file="${line%.gz}.info"
        if [ -f "$info_file" ]; then
            echo "  $(grep "Date:" "$info_file" | cut -d' ' -f2-)"
            echo "  $(grep "Size:" "$info_file" | cut -d' ' -f2-)"
        fi
        echo ""
    done
}

# Function to setup automatic backups (cron job)
setup_cron_job() {
    local cron_schedule=${1:-"0 2 * * *"} # Daily at 2 AM
    
    log_message "Setting up automatic backup with cron schedule: $cron_schedule"
    
    # Create cron job
    local cron_entry="$cron_schedule $SCRIPT_DIR/database-backup.sh scheduled"
    
    # Add to crontab
    (crontab -l 2>/dev/null; echo "$cron_entry") | crontab -
    
    log_message "Cron job setup completed"
    log_message "To view cron jobs: crontab -l"
    log_message "To edit cron jobs: crontab -e"
}

# Script usage
case "${1:-}" in
    "backup"|"scheduled")
        perform_backup "${1:-scheduled}"
        ;;
    "restore")
        if [ $# -lt 7 ]; then
            echo "Usage: $0 restore <backup_file> <host> <port> <database> <user> <password>"
            exit 1
        fi
        restore_database "$2" "$3" "$4" "$5" "$6" "$7"
        ;;
    "list")
        list_backups
        ;;
    "cleanup")
        cleanup_old_backups
        ;;
    "setup-cron")
        setup_cron_job "$2"
        ;;
    "verify")
        if [ $# -lt 2 ]; then
            echo "Usage: $0 verify <backup_file>"
            exit 1
        fi
        verify_backup "$2"
        ;;
    *)
        echo "Database Backup Script for Xurya PM"
        echo "====================================="
        echo ""
        echo "Usage: $0 [COMMAND] [OPTIONS]"
        echo ""
        echo "Commands:"
        echo "  backup          Create a manual backup"
        echo "  scheduled       Create a scheduled backup (default)"
        echo "  restore <file>  Restore database from backup file"
        echo "  list            List available backups"
        echo "  cleanup         Clean old backups"
        echo "  setup-cron      Setup automatic backup cron job"
        echo "  verify <file>   Verify backup file integrity"
        echo ""
        echo "Examples:"
        echo "  $0 backup                    # Create manual backup"
        echo "  $0 scheduled                 # Create scheduled backup"
        echo "  $0 restore backup.sql.gz localhost 3306 xurya_pm root password"
        echo "  $0 list                      # List all backups"
        echo "  $0 setup-cron '0 2 * * *'   # Setup daily backup at 2 AM"
        echo "  $0 verify backup.sql.gz      # Verify backup integrity"
        echo ""
        exit 1
        ;;
esac
