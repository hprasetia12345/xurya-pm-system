#!/bin/bash

# Deployment Script for Xurya PM
# This script handles deployment to different environments

set -e  # Exit on any error

# Configuration
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(dirname "$(dirname "$SCRIPT_DIR")")"
BACKUP_DIR="$PROJECT_ROOT/infrastructure/backups"
LOG_FILE="$PROJECT_ROOT/infrastructure/logs/deployment.log"
CONFIG_FILE="$PROJECT_ROOT/.env"

# Create necessary directories
mkdir -p "$BACKUP_DIR"
mkdir -p "$(dirname "$LOG_FILE")"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Logging function
log_message() {
    local level=$1
    local message=$2
    local timestamp=$(date '+%Y-%m-%d %H:%M:%S')
    
    case $level in
        "INFO")
            echo -e "${GREEN}[INFO]${NC} $message"
            ;;
        "WARN")
            echo -e "${YELLOW}[WARN]${NC} $message"
            ;;
        "ERROR")
            echo -e "${RED}[ERROR]${NC} $message"
            ;;
        "DEBUG")
            echo -e "${BLUE}[DEBUG]${NC} $message"
            ;;
        *)
            echo "[$level] $message"
            ;;
    esac
    
    echo "[$timestamp] [$level] $message" >> "$LOG_FILE"
}

# Load environment variables
load_env() {
    if [ -f "$CONFIG_FILE" ]; then
        export $(grep -v '^#' "$CONFIG_FILE" | xargs)
        log_message "INFO" "Environment variables loaded from $CONFIG_FILE"
    else
        log_message "ERROR" ".env file not found at $CONFIG_FILE"
        exit 1
    fi
}

# Validate environment
validate_environment() {
    local env=$1
    
    case $env in
        "local"|"staging"|"production")
            log_message "INFO" "Environment '$env' is valid"
            ;;
        *)
            log_message "ERROR" "Invalid environment '$env'. Must be one of: local, staging, production"
            exit 1
            ;;
    esac
}

# Check prerequisites
check_prerequisites() {
    log_message "INFO" "Checking prerequisites..."
    
    # Check Node.js
    if ! command -v node &> /dev/null; then
        log_message "ERROR" "Node.js is not installed"
        exit 1
    fi
    
    # Check npm
    if ! command -v npm &> /dev/null; then
        log_message "ERROR" "npm is not installed"
        exit 1
    fi
    
    # Check MySQL
    if ! command -v mysql &> /dev/null; then
        log_message "ERROR" "MySQL client is not installed"
        exit 1
    fi
    
    # Check mysqldump
    if ! command -v mysqldump &> /dev/null; then
        log_message "ERROR" "mysqldump is not installed"
        exit 1
    fi
    
    log_message "INFO" "All prerequisites are satisfied"
}

# Backup current database
backup_database() {
    local env=$1
    
    log_message "INFO" "Creating database backup before deployment..."
    
    local backup_script="$PROJECT_ROOT/infrastructure/backup/database-backup.sh"
    
    if [ -f "$backup_script" ]; then
        chmod +x "$backup_script"
        "$backup_script" "backup"
        log_message "INFO" "Database backup completed"
    else
        log_message "WARN" "Backup script not found, skipping database backup"
    fi
}

# Install dependencies
install_dependencies() {
    log_message "INFO" "Installing dependencies..."
    
    cd "$PROJECT_ROOT/backend"
    
    if [ "$1" = "production" ]; then
        npm ci --production
        log_message "INFO" "Production dependencies installed"
    else
        npm install
        log_message "INFO" "All dependencies installed"
    fi
}

# Run database migrations
run_migrations() {
    local env=$1
    
    log_message "INFO" "Running database migrations for $env environment..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Create tables if they don't exist
    local setup_sql="$PROJECT_ROOT/backend/setup_db.sql"
    if [ -f "$setup_sql" ]; then
        log_message "INFO" "Running database setup script..."
        
        # Get database config for the environment
        case $env in
            "local")
                mysql -h"$DB_HOST_LOCAL" -P"$DB_PORT_LOCAL" -u"$DB_USER_LOCAL" -p"$DB_PASSWORD_LOCAL" "$DB_NAME_LOCAL" < "$setup_sql"
                ;;
            "staging")
                mysql -h"$DB_HOST_STAGING" -P"$DB_PORT_STAGING" -u"$DB_USER_STAGING" -p"$DB_PASSWORD_STAGING" "$DB_NAME_STAGING" < "$setup_sql"
                ;;
            "production")
                mysql -h"$DB_HOST_PROD" -P"$DB_PORT_PROD" -u"$DB_USER_PROD" -p"$DB_PASSWORD_PROD" "$DB_NAME_PROD" < "$setup_sql"
                ;;
        esac
        
        log_message "INFO" "Database setup completed"
    else
        log_message "WARN" "Database setup script not found"
    fi
    
    # Run database optimization
    local optimize_sql="$PROJECT_ROOT/backend/optimize_database.sql"
    if [ -f "$optimize_sql" ]; then
        log_message "INFO" "Running database optimization..."
        
        case $env in
            "local")
                mysql -h"$DB_HOST_LOCAL" -P"$DB_PORT_LOCAL" -u"$DB_USER_LOCAL" -p"$DB_PASSWORD_LOCAL" "$DB_NAME_LOCAL" < "$optimize_sql"
                ;;
            "staging")
                mysql -h"$DB_HOST_STAGING" -P"$DB_PORT_STAGING" -u"$DB_USER_STAGING" -p"$DB_PASSWORD_STAGING" "$DB_NAME_STAGING" < "$optimize_sql"
                ;;
            "production")
                mysql -h"$DB_HOST_PROD" -P"$DB_PORT_PROD" -u"$DB_USER_PROD" -p"$DB_PASSWORD_PROD" "$DB_NAME_PROD" < "$optimize_sql"
                ;;
        esac
        
        log_message "INFO" "Database optimization completed"
    fi
}

# Build application
build_application() {
    log_message "INFO" "Building application..."
    
    cd "$PROJECT_ROOT/frontend"
    
    if [ "$1" = "production" ]; then
        npm run build
        log_message "INFO" "Frontend build completed"
    else
        log_message "INFO" "Skipping frontend build (development mode)"
    fi
}

# Start application
start_application() {
    local env=$1
    
    log_message "INFO" "Starting application in $env mode..."
    
    cd "$PROJECT_ROOT/backend"
    
    # Set environment variables
    export NODE_ENV=$env
    export DB_ENV=$env
    
    # Start the application
    if [ "$env" = "production" ]; then
        # Use process manager for production
        if command -v pm2 &> /dev/null; then
            pm2 start server.js --name "xurya-pm" --env production
            log_message "INFO" "Application started with PM2"
        else
            log_message "WARN" "PM2 not found, starting with Node.js directly"
            nohup node server.js > "$PROJECT_ROOT/infrastructure/logs/app.log" 2>&1 &
            echo $! > "$PROJECT_ROOT/infrastructure/app.pid"
            log_message "INFO" "Application started with Node.js"
        fi
    else
        # Development mode
        npm run dev
    fi
}

# Stop application
stop_application() {
    log_message "INFO" "Stopping application..."
    
    # Stop PM2 processes
    if command -v pm2 &> /dev/null; then
        pm2 stop xurya-pm || true
        pm2 delete xurya-pm || true
    fi
    
    # Stop Node.js processes
    if [ -f "$PROJECT_ROOT/infrastructure/app.pid" ]; then
        local pid=$(cat "$PROJECT_ROOT/infrastructure/app.pid")
        if kill -0 "$pid" 2>/dev/null; then
            kill "$pid"
            log_message "INFO" "Application stopped (PID: $pid)"
        fi
        rm "$PROJECT_ROOT/infrastructure/app.pid"
    fi
    
    # Kill any remaining Node.js processes on the port
    local port=${PORT:-3000}
    local pid=$(lsof -ti:$port 2>/dev/null || true)
    if [ ! -z "$pid" ]; then
        kill -9 "$pid" 2>/dev/null || true
        log_message "INFO" "Killed process on port $port"
    fi
}

# Health check
health_check() {
    local max_attempts=30
    local attempt=1
    
    log_message "INFO" "Performing health check..."
    
    while [ $attempt -le $max_attempts ]; do
        if curl -f http://localhost:${PORT:-3000}/health >/dev/null 2>&1; then
            log_message "INFO" "Health check passed (attempt $attempt/$max_attempts)"
            return 0
        fi
        
        log_message "DEBUG" "Health check failed (attempt $attempt/$max_attempts), retrying in 5 seconds..."
        sleep 5
        ((attempt++))
    done
    
    log_message "ERROR" "Health check failed after $max_attempts attempts"
    return 1
}

# Rollback deployment
rollback() {
    log_message "WARN" "Rolling back deployment..."
    
    # Stop current application
    stop_application
    
    # Restore database from latest backup
    local latest_backup=$(ls -t "$BACKUP_DIR"/*.sql.gz 2>/dev/null | head -1)
    if [ ! -z "$latest_backup" ]; then
        log_message "INFO" "Restoring database from: $latest_backup"
        
        # Extract and restore backup
        gunzip -c "$latest_backup" | mysql -h"$DB_HOST_LOCAL" -P"$DB_PORT_LOCAL" -u"$DB_USER_LOCAL" -p"$DB_PASSWORD_LOCAL" "$DB_NAME_LOCAL"
        
        log_message "INFO" "Database restored successfully"
    else
        log_message "ERROR" "No backup found for rollback"
        exit 1
    fi
    
    # Start application
    start_application "$NODE_ENV"
    
    log_message "INFO" "Rollback completed"
}

# Main deployment function
deploy() {
    local env=$1
    
    log_message "INFO" "Starting deployment to $env environment..."
    
    # Validate environment
    validate_environment "$env"
    
    # Check prerequisites
    check_prerequisites
    
    # Load environment variables
    load_env
    
    # Stop current application
    stop_application
    
    # Backup current database
    backup_database "$env"
    
    # Install dependencies
    install_dependencies "$env"
    
    # Run database migrations
    run_migrations "$env"
    
    # Build application
    build_application "$env"
    
    # Start application
    start_application "$env"
    
    # Health check
    if health_check; then
        log_message "INFO" "Deployment to $env completed successfully"
    else
        log_message "ERROR" "Deployment failed, initiating rollback..."
        rollback
        exit 1
    fi
}

# Usage information
usage() {
    echo "Deployment Script for Xurya PM"
    echo "================================="
    echo ""
    echo "Usage: $0 [COMMAND] [ENVIRONMENT]"
    echo ""
    echo "Commands:"
    echo "  deploy <env>    Deploy to specified environment"
    echo "  start <env>     Start application in specified environment"
    echo "  stop           Stop application"
    echo "  restart <env>  Restart application in specified environment"
    echo "  health         Perform health check"
    echo "  rollback       Rollback to previous deployment"
    echo "  status         Show application status"
    echo ""
    echo "Environments:"
    echo "  local          Local development environment"
    echo "  staging        Staging environment"
    echo "  production     Production environment"
    echo ""
    echo "Examples:"
    echo "  $0 deploy local         # Deploy to local environment"
    echo "  $0 deploy staging       # Deploy to staging environment"
    echo "  $0 deploy production    # Deploy to production environment"
    echo "  $0 restart production   # Restart production application"
    echo "  $0 health               # Check application health"
    echo ""
}

# Show application status
show_status() {
    log_message "INFO" "Application status:"
    
    # Check if application is running
    if curl -f http://localhost:${PORT:-3000}/health >/dev/null 2>&1; then
        log_message "INFO" "Application is running and healthy"
    else
        log_message "WARN" "Application is not running or unhealthy"
    fi
    
    # Show PM2 status if available
    if command -v pm2 &> /dev/null; then
        pm2 status xurya-pm 2>/dev/null || log_message "INFO" "PM2 process not found"
    fi
    
    # Show database connection status
    if [ -f "$CONFIG_FILE" ]; then
        load_env
        log_message "INFO" "Database environment: $DB_ENV"
        
        # Test database connection
        if mysql -h"$DB_HOST_LOCAL" -P"$DB_PORT_LOCAL" -u"$DB_USER_LOCAL" -p"$DB_PASSWORD_LOCAL" -e "SELECT 1;" "$DB_NAME_LOCAL" >/dev/null 2>&1; then
            log_message "INFO" "Database connection: OK"
        else
            log_message "ERROR" "Database connection: FAILED"
        fi
    fi
}

# Main script execution
case "${1:-}" in
    "deploy")
        if [ $# -lt 2 ]; then
            echo "Error: Environment required for deploy command"
            usage
            exit 1
        fi
        deploy "$2"
        ;;
    "start")
        if [ $# -lt 2 ]; then
            echo "Error: Environment required for start command"
            usage
            exit 1
        fi
        load_env
        start_application "$2"
        ;;
    "stop")
        load_env
        stop_application
        ;;
    "restart")
        if [ $# -lt 2 ]; then
            echo "Error: Environment required for restart command"
            usage
            exit 1
        fi
        load_env
        stop_application
        start_application "$2"
        ;;
    "health")
        load_env
        health_check
        ;;
    "rollback")
        load_env
        rollback
        ;;
    "status")
        load_env
        show_status
        ;;
    *)
        usage
        exit 1
        ;;
esac
