# Database Backup Script for Xurya PM (Windows PowerShell)
# This script creates automatic database backups to .sql files

# Configuration
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent (Split-Path -Parent $ScriptDir)
$BackupDir = Join-Path $ProjectRoot "infrastructure\backups"
$LogFile = Join-Path $BackupDir "backup.log"
$ConfigFile = Join-Path $ProjectRoot ".env"

# Create backup directory if it doesn't exist
if (!(Test-Path $BackupDir)) {
    New-Item -ItemType Directory -Path $BackupDir -Force
}

# Load environment variables
if (Test-Path $ConfigFile) {
    Get-Content $ConfigFile | ForEach-Object {
        if ($_ -match '^([^#].+?)\s*=\s*(.+)$') {
            [Environment]::SetEnvironmentVariable($matches[1], $matches[2])
        }
    }
} else {
    Write-Error "Error: .env file not found at $ConfigFile"
    exit 1
}

# Function to log messages
function Log-Message {
    param([string]$Message)
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    $logEntry = "[$timestamp] $Message"
    Write-Host $logEntry
    Add-Content -Path $LogFile -Value $logEntry
}

# Function to check database connection
function Test-DatabaseConnection {
    param(
        [string]$Host,
        [int]$Port,
        [string]$Database,
        [string]$User,
        [string]$Password
    )
    
    try {
        $connectionString = "server=$Host;port=$Port;database=$Database;user id=$User;password=$Password"
        $connection = New-Object System.Data.MySql.MySqlConnection($connectionString)
        $connection.Open()
        $connection.Close()
        return $true
    } catch {
        return $false
    }
}

# Function to create database backup
function New-DatabaseBackup {
    param(
        [string]$Host,
        [int]$Port,
        [string]$Database,
        [string]$User,
        [string]$Password,
        [string]$BackupType
    )
    
    $timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
    $backupFile = Join-Path $BackupDir "${Database}_${BackupType}_${timestamp}.sql"
    $compressedFile = "$backupFile.gz"
    
    Log-Message "Starting $BackupType backup for database: $Database"
    
    # Check database connection
    if (!(Test-DatabaseConnection -Host $Host -Port $Port -Database $Database -User $User -Password $Password)) {
        Log-Message "Error: Cannot connect to database $Database on $Host`:$Port"
        return $false
    }
    
    Log-Message "Creating backup file: $backupFile"
    
    try {
        # Create backup using mysqldump
        $mysqldumpArgs = @(
            "--host=$Host",
            "--port=$Port",
            "--user=$User",
            "--password=$Password",
            "--single-transaction",
            "--routines",
            "--triggers",
            "--events",
            "--hex-blob",
            "--default-character-set=utf8mb4",
            "--complete-insert",
            "--extended-insert",
            "--quick",
            "--lock-tables=0",
            $Database
        )
        
        & mysqldump $mysqldumpArgs | Out-File -FilePath $backupFile -Encoding UTF8
        
        if ($LASTEXITCODE -eq 0) {
            # Compress backup
            Compress-Archive -Path $backupFile -DestinationPath "$backupFile.zip" -Force
            Remove-Item $backupFile -Force
            $compressedFile = "$backupFile.zip"
            
            # Get file size
            $fileSize = (Get-Item $compressedFile).Length / 1MB
            $fileSizeStr = "{0:N2} MB" -f $fileSize
            
            Log-Message "Backup completed successfully: $compressedFile (Size: $fileSizeStr)"
            
            # Create backup info file
            $infoFile = $backupFile.Replace(".sql", ".info").Replace(".zip", ".info")
            $tableCount = & mysql -h$Host -P$Port -u$User -p$Password -e "USE $Database; SHOW TABLES;" 2>$null | Measure-Object -Line | Select-Object -ExpandProperty Lines
            $tableCount = $tableCount - 1 # Remove header
            
            $infoContent = @"
Backup Information
==================
Database: $Database
Host: $Host`:$Port
Type: $BackupType
Date: $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')
File: $(Split-Path $compressedFile -Leaf)
Size: $fileSizeStr
Tables: $tableCount
"@
            
            Set-Content -Path $infoFile -Value $infoContent -Encoding UTF8
            
            return $true
        } else {
            Log-Message "Error: Backup failed for database: $Database"
            # Remove partial backup file
            if (Test-Path $backupFile) {
                Remove-Item $backupFile -Force
            }
            return $false
        }
    } catch {
        Log-Message "Error: Backup failed with exception: $($_.Exception.Message)"
        # Remove partial backup file
        if (Test-Path $backupFile) {
            Remove-Item $backupFile -Force
        }
        return $false
    }
}

# Function to clean old backups
function Remove-OldBackups {
    $daysToKeep = if ($env:BACKUP_RETENTION_DAYS) { [int]$env:BACKUP_RETENTION_DAYS } else { 30 }
    
    Log-Message "Cleaning up backups older than $daysToKeep days"
    
    # Remove old backup files
    Get-ChildItem -Path $BackupDir -Filter "*.zip" | Where-Object {
        $_.CreationTime -lt (Get-Date).AddDays(-$daysToKeep)
    } | Remove-Item -Force
    
    Get-ChildItem -Path $BackupDir -Filter "*.info" | Where-Object {
        $_.CreationTime -lt (Get-Date).AddDays(-$daysToKeep)
    } | Remove-Item -Force
    
    Log-Message "Cleanup completed"
}

# Function to verify backup integrity
function Test-BackupIntegrity {
    param([string]$BackupFile)
    
    if (Test-Path $BackupFile) {
        try {
            # Test zip integrity
            Add-Type -AssemblyName System.IO.Compression.FileSystem
            [System.IO.Compression.ZipFile]::OpenRead($BackupFile) | Out-Null
            Log-Message "Backup integrity verified: $(Split-Path $BackupFile -Leaf)"
            return $true
        } catch {
            Log-Message "Error: Backup integrity check failed: $(Split-Path $BackupFile -Leaf)"
            return $false
        }
    } else {
        Log-Message "Error: Backup file not found: $BackupFile"
        return $false
    }
}

# Main backup function
function Invoke-DatabaseBackup {
    param([string]$BackupType = "scheduled")
    
    Log-Message "Starting database backup process (Type: $BackupType)"
    
    # Backup local database (XAMPP)
    if ($env:DB_HOST_LOCAL -and $env:DB_NAME_LOCAL) {
        Log-Message "Backing up local database (XAMPP)"
        if (New-DatabaseBackup -Host $env:DB_HOST_LOCAL -Port $env:DB_PORT_LOCAL -Database $env:DB_NAME_LOCAL -User $env:DB_USER_LOCAL -Password $env:DB_PASSWORD_LOCAL -BackupType "local") {
            $localBackup = Get-ChildItem -Path $BackupDir -Filter "${env:DB_NAME_LOCAL}_local_*.zip" | Sort-Object CreationTime -Descending | Select-Object -First 1
            Test-BackupIntegrity -BackupFile $localBackup.FullName
        }
    }
    
    # Backup production database (if configured)
    if ($env:DB_HOST_PROD -and $env:DB_NAME_PROD) {
        Log-Message "Backing up production database"
        if (New-DatabaseBackup -Host $env:DB_HOST_PROD -Port $env:DB_PORT_PROD -Database $env:DB_NAME_PROD -User $env:DB_USER_PROD -Password $env:DB_PASSWORD_PROD -BackupType "production") {
            $prodBackup = Get-ChildItem -Path $BackupDir -Filter "${env:DB_NAME_PROD}_production_*.zip" | Sort-Object CreationTime -Descending | Select-Object -First 1
            Test-BackupIntegrity -BackupFile $prodBackup.FullName
        }
    }
    
    # Backup staging database (if configured)
    if ($env:DB_HOST_STAGING -and $env:DB_NAME_STAGING) {
        Log-Message "Backing up staging database"
        if (New-DatabaseBackup -Host $env:DB_HOST_STAGING -Port $env:DB_PORT_STAGING -Database $env:DB_NAME_STAGING -User $env:DB_USER_STAGING -Password $env:DB_PASSWORD_STAGING -BackupType "staging") {
            $stagingBackup = Get-ChildItem -Path $BackupDir -Filter "${env:DB_NAME_STAGING}_staging_*.zip" | Sort-Object CreationTime -Descending | Select-Object -First 1
            Test-BackupIntegrity -BackupFile $stagingBackup.FullName
        }
    }
    
    # Clean old backups
    Remove-OldBackups
    
    Log-Message "Database backup process completed"
}

# Function to restore database from backup
function Restore-Database {
    param(
        [string]$BackupFile,
        [string]$TargetHost,
        [int]$TargetPort,
        [string]$TargetDatabase,
        [string]$TargetUser,
        [string]$TargetPassword
    )
    
    if (!(Test-Path $BackupFile)) {
        Log-Message "Error: Backup file not found: $BackupFile"
        return $false
    }
    
    Log-Message "Restoring database from: $BackupFile"
    
    try {
        # Extract backup if compressed
        if ($BackupFile -like "*.zip") {
            $tempDir = Join-Path $env:TEMP "backup_restore_$(Get-Date -Format yyyyMMddHHmmss)"
            New-Item -ItemType Directory -Path $tempDir -Force | Out-Null
            
            Expand-Archive -Path $BackupFile -DestinationPath $tempDir -Force
            $sqlFile = Get-ChildItem -Path $tempDir -Filter "*.sql" | Select-Object -First 1
            
            if ($sqlFile) {
                # Restore from extracted SQL file
                & mysql -h$TargetHost -P$TargetPort -u$TargetUser -p$TargetPassword $TargetDatabase < $sqlFile.FullName 2>>$LogFile
                $success = $LASTEXITCODE -eq 0
                
                # Clean up temp directory
                Remove-Item -Path $tempDir -Recurse -Force
                
                if ($success) {
                    Log-Message "Database restored successfully from: $(Split-Path $BackupFile -Leaf)"
                    return $true
                } else {
                    Log-Message "Error: Database restore failed from: $(Split-Path $BackupFile -Leaf)"
                    return $false
                }
            } else {
                Log-Message "Error: No SQL file found in backup archive"
                Remove-Item -Path $tempDir -Recurse -Force
                return $false
            }
        } elseif ($BackupFile -like "*.sql") {
            # Direct restore from SQL file
            & mysql -h$TargetHost -P$TargetPort -u$TargetUser -p$TargetPassword $TargetDatabase < $BackupFile 2>>$LogFile
            $success = $LASTEXITCODE -eq 0
            
            if ($success) {
                Log-Message "Database restored successfully from: $(Split-Path $BackupFile -Leaf)"
                return $true
            } else {
                Log-Message "Error: Database restore failed from: $(Split-Path $BackupFile -Leaf)"
                return $false
            }
        } else {
            Log-Message "Error: Unsupported backup file format"
            return $false
        }
    } catch {
        Log-Message "Error: Database restore failed with exception: $($_.Exception.Message)"
        return $false
    }
}

# Function to list available backups
function Get-Backups {
    Write-Host "Available Backups:"
    Write-Host "=================="
    
    Get-ChildItem -Path $BackupDir -Filter "*.zip" | ForEach-Object {
        Write-Host "$($_.Name) - $($_.CreationTime) - $([math]::Round($_.Length / 1MB, 2)) MB"
        
        # Show info file if available
        $infoFile = $_.FullName.Replace(".zip", ".info")
        if (Test-Path $infoFile) {
            $infoContent = Get-Content $infoFile
            $dateLine = $infoContent | Where-Object { $_ -match "Date:" }
            $sizeLine = $infoContent | Where-Object { $_ -match "Size:" }
            if ($dateLine) { Write-Host "  $dateLine" }
            if ($sizeLine) { Write-Host "  $sizeLine" }
        }
        Write-Host ""
    }
}

# Function to setup scheduled task (Windows Task Scheduler)
function New-ScheduledBackupTask {
    param([string]$Schedule = "2:00:00") # Daily at 2 AM
    
    Log-Message "Setting up automatic backup with schedule: $Schedule"
    
    $taskName = "XuryaPM_DatabaseBackup"
    $taskDescription = "Automatic database backup for Xurya PM"
    $scriptPath = $MyInvocation.MyCommand.Path
    
    # Create scheduled task action
    $action = New-ScheduledTaskAction -Execute "powershell.exe" -Argument "-NoProfile -ExecutionPolicy Bypass -File `"$scriptPath`" scheduled"
    
    # Create trigger
    $trigger = New-ScheduledTaskTrigger -Daily -At $Schedule
    
    # Register scheduled task
    Register-ScheduledTask -TaskName $taskName -Action $action -Trigger $trigger -Description $taskDescription -Force
    
    Log-Message "Scheduled task setup completed"
    Log-Message "Task name: $taskName"
    Log-Message "To view tasks: Get-ScheduledTask"
    Log-Message "To run manually: Start-ScheduledTask -TaskName `"$taskName`""
}

# Main script execution
switch ($args[0]) {
    "backup" {
        Invoke-DatabaseBackup -BackupType "manual"
    }
    "scheduled" {
        Invoke-DatabaseBackup -BackupType "scheduled"
    }
    default {
        Invoke-DatabaseBackup -BackupType "scheduled"
    }
    "restore" {
        if ($args.Length -lt 6) {
            Write-Host "Usage: .\database-backup.ps1 restore <backup_file> <host> <port> <database> <user> <password>"
            exit 1
        }
        Restore-Database -BackupFile $args[1] -TargetHost $args[2] -TargetPort $args[3] -TargetDatabase $args[4] -TargetUser $args[5] -TargetPassword $args[6]
    }
    "list" {
        Get-Backups
    }
    "cleanup" {
        Remove-OldBackups
    }
    "setup-task" {
        New-ScheduledBackupTask -Schedule $args[1]
    }
    "verify" {
        if ($args.Length -lt 2) {
            Write-Host "Usage: .\database-backup.ps1 verify <backup_file>"
            exit 1
        }
        Test-BackupIntegrity -BackupFile $args[1]
    }
    default {
        Write-Host "Database Backup Script for Xurya PM (Windows PowerShell)"
        Write-Host "======================================================="
        Write-Host ""
        Write-Host "Usage: .\database-backup.ps1 [COMMAND] [OPTIONS]"
        Write-Host ""
        Write-Host "Commands:"
        Write-Host "  backup          Create a manual backup"
        Write-Host "  scheduled       Create a scheduled backup (default)"
        Write-Host "  restore <file>  Restore database from backup file"
        Write-Host "  list            List available backups"
        Write-Host "  cleanup         Clean old backups"
        Write-Host "  setup-task      Setup automatic backup scheduled task"
        Write-Host "  verify <file>   Verify backup file integrity"
        Write-Host ""
        Write-Host "Examples:"
        Write-Host "  .\database-backup.ps1 backup                    # Create manual backup"
        Write-Host "  .\database-backup.ps1 scheduled                 # Create scheduled backup"
        Write-Host "  .\database-backup.ps1 restore backup.zip localhost 3306 xurya_pm root password"
        Write-Host "  .\database-backup.ps1 list                      # List all backups"
        Write-Host "  .\database-backup.ps1 setup-task '2:00:00'      # Setup daily backup at 2 AM"
        Write-Host "  .\database-backup.ps1 verify backup.zip           # Verify backup integrity"
        Write-Host ""
        exit 1
    }
}
