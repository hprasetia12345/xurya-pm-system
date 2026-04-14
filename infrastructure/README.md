# Xurya PM Infrastructure & Deployment Guide

This directory contains all infrastructure and deployment configurations for the Xurya Project Management System.

## Directory Structure

```
infrastructure/
|-- backup/                    # Database backup scripts and configurations
|   |-- database-backup.sh     # Linux/macOS backup script
|   |-- database-backup.ps1    # Windows PowerShell backup script
|   `-- backups/               # Backup storage directory
|-- deployment/                # Deployment scripts and configurations
|   |-- deploy.sh              # Linux/macOS deployment script
|   |-- deploy.ps1             # Windows PowerShell deployment script
|   `-- logs/                  # Deployment logs
|-- config/                    # Configuration files
|   |-- database.js            # Database configuration management
|   `-- nginx.conf             # Nginx configuration (for production)
|-- monitoring/                # Monitoring and health check scripts
|   |-- health-check.sh        # Application health monitoring
|   `-- performance-monitor.sh  # Performance monitoring script
`-- ssl/                       # SSL certificates (for production)
```

## Environment Configuration

### Database Environments

The system supports three database environments:

1. **Local Development (XAMPP)**
   - Used for local development and testing
   - Database: MySQL on XAMPP
   - Configuration: `.env` file with `DB_HOST_LOCAL`, `DB_USER_LOCAL`, etc.

2. **Staging Environment**
   - Used for testing before production deployment
   - Database: Remote MySQL server
   - Configuration: `.env` file with `DB_HOST_STAGING`, `DB_USER_STAGING`, etc.

3. **Production Environment**
   - Used for live production deployment
   - Database: Remote MySQL server
   - Configuration: `.env` file with `DB_HOST_PROD`, `DB_USER_PROD`, etc.

### Environment Variables

Create a `.env` file in the backend directory with the following structure:

```bash
# Local Development Database (XAMPP)
DB_HOST_LOCAL=localhost
DB_USER_LOCAL=root
DB_PASSWORD_LOCAL=
DB_NAME_LOCAL=xurya_pm
DB_PORT_LOCAL=3306

# Production Database (Online Hosting)
DB_HOST_PROD=your-production-host.com
DB_USER_PROD=your-production-user
DB_PASSWORD_PROD=your-production-password
DB_NAME_PROD=your-production-database
DB_PORT_PROD=3306

# Staging Database (Testing Environment)
DB_HOST_STAGING=your-staging-host.com
DB_USER_STAGING=your-staging-user
DB_PASSWORD_STAGING=your-staging-password
DB_NAME_STAGING=your-staging-database
DB_PORT_STAGING=3306

# Environment Selection
NODE_ENV=development
DB_ENV=local

# Application Settings
PORT=3000
JWT_SECRET=your_jwt_secret_key_here
FRONTEND_URL=http://localhost:5173

# Backup Settings
BACKUP_RETENTION_DAYS=30
AUTO_BACKUP_ENABLED=true
```

## Database Backup

### Automatic Backup Setup

#### Linux/macOS

1. Make the backup script executable:
   ```bash
   chmod +x infrastructure/backup/database-backup.sh
   ```

2. Setup automatic daily backup at 2 AM:
   ```bash
   cd infrastructure/backup
   ./database-backup.sh setup-cron "0 2 * * *"
   ```

3. Verify cron job:
   ```bash
   crontab -l
   ```

#### Windows

1. Run PowerShell as Administrator
2. Navigate to the backup directory:
   ```powershell
   cd infrastructure\backup
   ```
3. Setup scheduled task:
   ```powershell
   .\database-backup.ps1 setup-task "2:00:00"
   ```

### Manual Backup

#### Linux/macOS
```bash
./database-backup.sh backup
```

#### Windows
```powershell
.\database-backup.ps1 backup
```

### Restore Database

#### Linux/macOS
```bash
./database-backup.sh restore backup_file.sql.gz localhost 3306 xurya_pm root password
```

#### Windows
```powershell
.\database-backup.ps1 restore backup_file.zip localhost 3306 xurya_pm root password
```

### List Available Backups

#### Linux/macOS
```bash
./database-backup.sh list
```

#### Windows
```powershell
.\database-backup.ps1 list
```

## Deployment

### Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher)
- MySQL (v5.7 or higher)
- Git

### Local Development Deployment

1. Install dependencies:
   ```bash
   cd backend
   npm install
   cd ../frontend
   npm install
   ```

2. Setup database:
   ```bash
   cd backend
   mysql -u root -p < setup_db.sql
   mysql -u root -p < optimize_database.sql
   ```

3. Start development server:
   ```bash
   cd backend
   npm run dev
   ```

4. Start frontend (in separate terminal):
   ```bash
   cd frontend
   npm run dev
   ```

### Production Deployment

#### Linux/macOS

1. Deploy to production:
   ```bash
   cd infrastructure
   ./deployment/deploy.sh production
   ```

2. Check application status:
   ```bash
   ./deployment/deploy.sh status
   ```

3. Perform health check:
   ```bash
   ./deployment/deploy.sh health
   ```

#### Windows

1. Deploy to production:
   ```powershell
   cd infrastructure\deployment
   .\deploy.ps1 production
   ```

2. Check application status:
   ```powershell
   .\deploy.ps1 status
   ```

3. Perform health check:
   ```powershell
   .\deploy.ps1 health
   ```

### Deployment Commands

| Command | Description |
|---------|-------------|
| `deploy <env>` | Deploy to specified environment |
| `start <env>` | Start application in specified environment |
| `stop` | Stop application |
| `restart <env>` | Restart application in specified environment |
| `health` | Perform health check |
| `rollback` | Rollback to previous deployment |
| `status` | Show application status |

### Environments

| Environment | Description | Use Case |
|-------------|-------------|----------|
| `local` | Local development | Development and testing |
| `staging` | Staging environment | Pre-production testing |
| `production` | Production environment | Live deployment |

## Database Optimization

### Index Optimization

The system includes optimized database indexes for improved performance:

```sql
-- Run optimization script
mysql -u root -p < optimize_database.sql
```

### Performance Monitoring

Monitor database performance with:

```sql
-- Check slow queries
SELECT 
    DIGEST_TEXT,
    COUNT_STAR,
    AVG_TIMER_WAIT/1000000000 AS avg_time_sec
FROM performance_schema.events_statements_summary_by_digest 
WHERE AVG_TIMER_WAIT > 0
ORDER BY avg_time_sec DESC
LIMIT 10;
```

## Security Considerations

### Database Security

1. **Never commit sensitive credentials to version control**
2. **Use strong passwords for production databases**
3. **Implement database user permissions properly**
4. **Regularly rotate database passwords**
5. **Use SSL connections for production databases**

### Application Security

1. **Environment variables should be set in production**
2. **JWT secrets should be strong and unique**
3. **Enable HTTPS in production**
4. **Implement rate limiting**
5. **Regular security audits**

## Monitoring

### Health Check Endpoint

Access the health check endpoint:
```bash
curl http://localhost:3000/health
```

Response includes:
- Application status
- Database connection status
- Environment information
- Database statistics

### Log Monitoring

Monitor application logs:
```bash
tail -f infrastructure/logs/deployment.log
```

### Database Monitoring

Monitor database performance:
```bash
./infrastructure/monitoring/performance-monitor.sh
```

## Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check database credentials in `.env`
   - Verify database server is running
   - Check network connectivity

2. **Port Already in Use**
   ```bash
   # Find process using port 3000
   lsof -ti:3000
   
   # Kill the process
   kill -9 <PID>
   ```

3. **Migration Failed**
   - Check database permissions
   - Verify SQL syntax
   - Check table existence

4. **Backup Failed**
   - Check database credentials
   - Verify backup directory permissions
   - Check available disk space

### Rollback Procedure

If deployment fails, the system automatically rolls back:

1. Stop current application
2. Restore database from latest backup
3. Restart application
4. Verify health check

Manual rollback:
```bash
./deployment/deploy.sh rollback
```

## SSL Configuration

For production deployment, configure SSL:

1. Obtain SSL certificate
2. Place certificate in `infrastructure/ssl/`
3. Configure Nginx with SSL
4. Update environment variables

## Maintenance

### Regular Tasks

1. **Database Backup** (Daily)
   - Automatic backup configured via cron/scheduled task

2. **Log Cleanup** (Weekly)
   ```bash
   find infrastructure/logs -name "*.log" -mtime +7 -delete
   ```

3. **Backup Cleanup** (Monthly)
   ```bash
   ./backup/database-backup.sh cleanup
   ```

4. **Database Optimization** (Monthly)
   ```bash
   mysql -u root -p -e "OPTIMIZE TABLE users, projects, tasks, project_phases;"
   ```

## Support

For deployment issues:

1. Check logs: `infrastructure/logs/deployment.log`
2. Verify environment variables in `.env`
3. Test database connection
4. Check system resources
5. Review this documentation

## Best Practices

1. **Always test in staging before production**
2. **Keep backups before major changes**
3. **Monitor system performance**
4. **Regular security updates**
5. **Document any custom configurations**
