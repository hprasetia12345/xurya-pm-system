const express = require('express');
const databaseConfig = require('./config/database');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

// Import routes
const authRoutes = require('./routes/auth');
const dataRoutes = require('./routes/data');
const taskRoutes = require('./routes/tasks');
const projectPhaseRoutes = require('./routes/projectPhases');
const notificationRoutes = require('./routes/notifications');
const scmRoutes = require('./routes/scm');
const adminRoutes = require('./routes/admin');
const reportsRoutes = require('./routes/reports');
const teamRoutes = require('./routes/team');
const dashboardRoutes = require('./routes/dashboard');
const bastRoutes = require('./routes/bast');
const postCommercialRoutes = require('./routes/postCommercial');
const governmentRelationsRoutes = require('./routes/governmentRelations');
const esQHSERoutes = require('./routes/esQHSE');
const epcRoutes = require('./routes/epc');
const vendorRoutes = require('./routes/vendor');
const clientRoutes = require('./routes/client');

// Initialize express app
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration
app.use(cors({
    origin: [
        process.env.FRONTEND_URL || 'http://localhost:5173',
        'http://localhost:5174',
        'http://localhost:5175',
        'http://localhost:5176',
        'http://localhost:5177',
        'http://localhost3:5173',
        'http://localhost3:5174',
        'http://localhost3:5175',
        'http://localhost3:5176',
        'http://localhost3:5177'
    ],
    credentials: true
}));

// Compression middleware
app.use(compression());

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
} else {
    app.use(morgan('combined'));
}

// Rate limiting - more lenient for development
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 1 * 60 * 1000, // 1 minute
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 1000, // limit each IP to 1000 requests per windowMs
    message: {
        success: false,
        message: 'Too many requests from this IP, please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api/', limiter);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Xurya PM Backend API',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            auth: '/api/auth',
            data: '/api/data'
        },
        documentation: 'API documentation available at /api endpoints'
    });
});

// Health check endpoint
app.get('/health', async (req, res) => {
    try {
        const dbHealth = await databaseConfig.healthCheck();
        const dbInfo = await databaseConfig.getDatabaseInfo();
        
        res.json({
            status: 'healthy',
            timestamp: new Date().toISOString(),
            environment: process.env.NODE_ENV || 'development',
            db_environment: databaseConfig.dbEnv,
            database: dbInfo,
            connections: dbHealth,
            version: '1.0.0'
        });
    } catch (error) {
        res.status(500).json({
            status: 'unhealthy',
            timestamp: new Date().toISOString(),
            error: error.message
        });
    }
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/data', dataRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/project-phases', projectPhaseRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/scm', scmRoutes);
app.use('/admin', adminRoutes);
app.use('/reports', reportsRoutes);
app.use('/team', teamRoutes);
app.use('/data/dashboard', dashboardRoutes);
app.use('/scm', bastRoutes);
app.use('/post-commercial', postCommercialRoutes);
app.use('/government-relations', governmentRelationsRoutes);
app.use('/es-qhse', esQHSERoutes);
app.use('/epc', epcRoutes);
app.use('/vendor', vendorRoutes);
app.use('/client', clientRoutes);

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        success: false,
        message: 'API endpoint not found'
    });
});

// Global error handler
app.use((error, req, res, next) => {
    console.error('Global error handler:', error);
    
    // Handle specific error types
    if (error.name === 'ValidationError') {
        return res.status(400).json({
            success: false,
            message: 'Validation error',
            errors: error.errors
        });
    }
    
    if (error.name === 'JsonWebTokenError') {
        return res.status(401).json({
            success: false,
            message: 'Invalid token'
        });
    }
    
    if (error.name === 'TokenExpiredError') {
        return res.status(401).json({
            success: false,
            message: 'Token expired'
        });
    }
    
    // Default error response
    res.status(error.status || 500).json({
        success: false,
        message: error.message || 'Internal server error',
        ...(process.env.NODE_ENV === 'development' && { stack: error.stack })
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`
=====================================
    Xurya PM Backend Server
=====================================
Server running on port: ${PORT}
Environment: ${process.env.NODE_ENV || 'development'}
API Base URL: http://localhost:${PORT}/api
Health Check: http://localhost:${PORT}/health
=====================================
    `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM received, shutting down gracefully');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT received, shutting down gracefully');
    process.exit(0);
});

module.exports = app;
