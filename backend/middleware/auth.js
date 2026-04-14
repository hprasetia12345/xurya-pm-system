const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mysql = require('mysql2/promise');

// Database connection pool
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'xurya_pm',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// JWT Secret
const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';

// Role-based menu configuration
const ROLE_MENUS = {
    'super_admin': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'User Management', icon: 'users', path: '/users' },
        { name: 'All Projects', icon: 'project', path: '/projects' },
        { name: 'System Settings', icon: 'settings', path: '/settings' },
        { name: 'Reports', icon: 'analytics', path: '/reports' }
    ],
    'project_manager': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'My Projects', icon: 'project', path: '/projects/my' },
        { name: 'Team Management', icon: 'team', path: '/team' },
        { name: 'Project Reports', icon: 'analytics', path: '/reports' },
        { name: 'EPC Management', icon: 'engineering', path: '/epc' }
    ],
    'engineering_lead': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Engineering Designs', icon: 'engineering', path: '/engineering/designs' },
        { name: 'Structural Analysis', icon: 'architecture', path: '/engineering/structural' },
        { name: 'Site Visit Reports', icon: 'location_on', path: '/engineering/site-visits' },
        { name: 'Technical Review', icon: 'approval', path: '/engineering/review' }
    ],
    'scm_manager': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Purchase Requests', icon: 'shopping_cart', path: '/scm/purchase-requests' },
        { name: 'Purchase Orders', icon: 'receipt', path: '/scm/purchase-orders' },
        { name: 'Vendor Management', icon: 'business', path: '/scm/vendors' },
        { name: 'Inventory', icon: 'inventory', path: '/scm/inventory' },
        { name: 'Payment Control', icon: 'payments', path: '/scm/payments' }
    ],
    'sales_marketing': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Sales Pipeline', icon: 'funnel', path: '/sales/pipeline' },
        { name: 'Leads', icon: 'lead', path: '/sales/leads' },
        { name: 'Customers', icon: 'people', path: '/sales/customers' },
        { name: 'Contracts', icon: 'description', path: '/sales/contracts' }
    ],
    'procurement_staff': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Purchase Requests', icon: 'shopping_cart', path: '/scm/purchase-requests' },
        { name: 'Purchase Orders', icon: 'receipt', path: '/scm/purchase-orders' },
        { name: 'Vendors', icon: 'business', path: '/scm/vendors' }
    ],
    'finance_accounting': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Invoices', icon: 'receipt_long', path: '/finance/invoices' },
        { name: 'Collections', icon: 'account_balance', path: '/finance/collections' },
        { name: 'Cost Monitoring', icon: 'trending_up', path: '/finance/costs' },
        { name: 'Customer Profiles', icon: 'person', path: '/finance/customers' }
    ],
    'operations_maintenance': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'O&M Handover', icon: 'handshake', path: '/om/handover' },
        { name: 'Performance Reports', icon: 'analytics', path: '/om/performance' },
        { name: 'After Sales', icon: 'support', path: '/om/after-sales' },
        { name: 'Training', icon: 'school', path: '/om/training' }
    ],
    'legal': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Contract Review', icon: 'gavel', path: '/legal/contracts' },
        { name: 'Term Sheets', icon: 'description', path: '/legal/term-sheets' },
        { name: 'Permits', icon: 'verified', path: '/legal/permits' },
        { name: 'Compliance', icon: 'policy', path: '/legal/compliance' }
    ],
    'government_relation': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Permit Acquisition', icon: 'verified', path: '/gov/permits' },
        { name: 'Stakeholders', icon: 'people', path: '/gov/stakeholders' },
        { name: 'Regulations', icon: 'library_books', path: '/gov/regulations' },
        { name: 'Annual Reports', icon: 'summarize', path: '/gov/reports' }
    ],
    'environmental_social': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'E&S Policy', icon: 'eco', path: '/es/policy' },
        { name: 'HSE Audits', icon: 'health_and_safety', path: '/es/audits' },
        { name: 'Certifications', icon: 'verified', path: '/es/certifications' },
        { name: 'E&S Reporting', icon: 'assessment', path: '/es/reports' }
    ],
    'epc_contractor': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'My Projects', icon: 'project', path: '/epc/projects' },
        { name: 'Progress Upload', icon: 'upload', path: '/epc/progress' },
        { name: 'Documents', icon: 'folder', path: '/epc/documents' },
        { name: 'BAST', icon: 'handshake', path: '/epc/bast' }
    ],
    'client_stakeholder': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'My Projects', icon: 'project', path: '/client/projects' },
        { name: 'Progress Reports', icon: 'analytics', path: '/client/reports' },
        { name: 'Documents', icon: 'folder', path: '/client/documents' },
        { name: 'Milestones', icon: 'flag', path: '/client/milestones' }
    ],
    'vendor_supplier': [
        { name: 'Dashboard', icon: 'dashboard', path: '/dashboard' },
        { name: 'Purchase Orders', icon: 'receipt', path: '/vendor/orders' },
        { name: 'Delivery Status', icon: 'local_shipping', path: '/vendor/delivery' },
        { name: 'Documents', icon: 'folder', path: '/vendor/documents' },
        { name: 'Payments', icon: 'payments', path: '/vendor/payments' }
    ]
};

// Role-based permissions
const ROLE_PERMISSIONS = {
    'super_admin': ['read', 'write', 'delete', 'admin'],
    'project_manager': ['read', 'write', 'delete'],
    'engineering_lead': ['read', 'write'],
    'scm_manager': ['read', 'write', 'delete'],
    'sales_marketing': ['read', 'write'],
    'procurement_staff': ['read', 'write'],
    'finance_accounting': ['read', 'write'],
    'operations_maintenance': ['read', 'write'],
    'legal': ['read', 'write'],
    'government_relation': ['read', 'write'],
    'environmental_social': ['read', 'write'],
    'epc_contractor': ['read', 'write'],
    'client_stakeholder': ['read'],
    'vendor_supplier': ['read', 'write']
};

// Generate JWT token with session timeout (1 hour)
const generateToken = (user) => {
    return jwt.sign(
        { 
            id: user.id,
            email: user.email,
            role: user.role,
            department: user.department,
            loginTime: Date.now(), // Track login time for session timeout
            lastActivity: Date.now() // Track last activity for timeout
        }, 
        JWT_SECRET, 
        { expiresIn: '1h' } // 1 hour session timeout
    );
};

// Generate refresh token for longer sessions
const generateRefreshToken = (user) => {
    return jwt.sign(
        { 
            id: user.id,
            email: user.email,
            type: 'refresh'
        }, 
        JWT_SECRET, 
        { expiresIn: '7d' } // 7 days refresh token
    );
};

// Verify JWT token
const verifyToken = (token) => {
    return jwt.verify(token, JWT_SECRET);
};

// Hash password
const hashPassword = async (password) => {
    const saltRounds = 12;
    return await bcrypt.hash(password, saltRounds);
};

// Compare password
const comparePassword = async (password, hashedPassword) => {
    return await bcrypt.compare(password, hashedPassword);
};

// Session timeout check (1 hour)
const checkSessionTimeout = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: 'Access token required' 
        });
    }

    try {
        const decoded = verifyToken(token);
        
        // Check session timeout (1 hour = 3600000 milliseconds)
        const currentTime = Date.now();
        const sessionAge = currentTime - decoded.loginTime;
        const maxSessionAge = 3600000; // 1 hour
        
        if (sessionAge > maxSessionAge) {
            return res.status(401).json({ 
                success: false, 
                message: 'Session expired due to inactivity',
                code: 'SESSION_TIMEOUT'
            });
        }
        
        // Update last activity time
        req.user = {
            ...decoded,
            lastActivity: currentTime
        };
        
        next();
    } catch (error) {
        return res.status(403).json({ 
            success: false, 
            message: 'Invalid or expired token' 
        });
    }
};

// Enhanced authentication middleware with session timeout
const authenticateToken = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) {
        return res.status(401).json({ 
            success: false, 
            message: 'Access token required' 
        });
    }

    try {
        const decoded = verifyToken(token);
        
        // Check session timeout (1 hour = 3600000 milliseconds)
        const currentTime = Date.now();
        const sessionAge = currentTime - decoded.loginTime;
        const maxSessionAge = 3600000; // 1 hour
        
        if (sessionAge > maxSessionAge) {
            return res.status(401).json({ 
                success: false, 
                message: 'Session expired due to inactivity',
                code: 'SESSION_TIMEOUT'
            });
        }
        
        // Update last activity time
        req.user = {
            ...decoded,
            lastActivity: currentTime
        };
        
        next();
    } catch (error) {
        return res.status(403).json({ 
            success: false, 
            message: 'Invalid or expired token' 
        });
    }
};

// RBAC middleware - Check if user has required role
const requireRole = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ 
                success: false, 
                message: 'Authentication required' 
            });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ 
                success: false, 
                message: 'Insufficient permissions' 
            });
        }

        next();
    };
};

// RBAC middleware - Check if user has required permission
const requirePermission = (permission) => {
    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ 
                success: false, 
                message: 'Authentication required' 
            });
        }

        const userPermissions = ROLE_PERMISSIONS[req.user.role] || [];
        if (!userPermissions.includes(permission)) {
            return res.status(403).json({ 
                success: false, 
                message: 'Insufficient permissions' 
            });
        }

        next();
    };
};

// Data filtering middleware - Filter data based on user's assignments
const filterUserData = (req, res, next) => {
    if (!req.user) {
        return res.status(401).json({ 
            success: false, 
            message: 'Authentication required' 
        });
    }

    // Add filtering conditions to request
    req.filterConditions = {
        user_id: req.user.id,
        email: req.user.email,
        department: req.user.department,
        role: req.user.role
    };

    // Super admin can see all data
    if (req.user.role === 'super_admin') {
        req.filterConditions = { ...req.filterConditions, canSeeAll: true };
    }

    next();
};

// Get user menu based on role
const getUserMenu = (role) => {
    return ROLE_MENUS[role] || [];
};

// Get user permissions based on role
const getUserPermissions = (role) => {
    return ROLE_PERMISSIONS[role] || [];
};

// Generate email verification token
const generateEmailVerificationToken = (email) => {
    const token = jwt.sign(
        { 
            email: email,
            type: 'email_verification',
            generatedAt: Date.now()
        }, 
        JWT_SECRET, 
        { expiresIn: '24h' } // Verification token expires in 24 hours
    );
    
    return token;
};

// Generate random verification code (6 digits)
const generateVerificationCode = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

// Enhanced email verification simulation
const simulateEmailVerification = (email) => {
    const verificationCode = generateVerificationCode();
    const verificationToken = generateEmailVerificationToken(email);
    
    // Simulate sending verification email
    console.log(`[EMAIL VERIFICATION] Verification email sent to: ${email}`);
    console.log(`[EMAIL VERIFICATION] Verification code: ${verificationCode} (for testing)`);
    console.log(`[EMAIL VERIFICATION] Verification token: ${verificationToken}`);
    
    // In production, this would send actual email with the verification code
    // Store verification code and token in database with expiration
    return {
        success: true,
        message: 'Verification email sent',
        verificationCode: verificationCode,
        verificationToken: verificationToken,
        expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString() // 24 hours from now
    };
};

// Verify email code with enhanced security
const verifyEmailCode = (email, code, storedCode) => {
    // Check if code matches
    if (code === storedCode) {
        return { success: true, message: 'Email verified successfully' };
    }
    return { success: false, message: 'Invalid verification code' };
};

// Verify email token
const verifyEmailToken = (token) => {
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // Check if token is for email verification
        if (decoded.type !== 'email_verification') {
            return { success: false, message: 'Invalid token type' };
        }
        
        return { success: true, data: decoded };
    } catch (error) {
        return { success: false, message: 'Invalid or expired verification token' };
    }
};

// Generate password reset token
const generatePasswordResetToken = (email) => {
    const token = jwt.sign(
        { 
            email: email,
            type: 'password_reset',
            generatedAt: Date.now()
        }, 
        JWT_SECRET, 
        { expiresIn: '1h' } // Password reset token expires in 1 hour
    );
    
    return token;
};

// Verify password reset token
const verifyPasswordResetToken = (token) => {
    try {
        const decoded = jwt.verify(token, JWT_SECRET);
        
        // Check if token is for password reset
        if (decoded.type !== 'password_reset') {
            return { success: false, message: 'Invalid token type' };
        }
        
        return { success: true, data: decoded };
    } catch (error) {
        return { success: false, message: 'Invalid or expired reset token' };
    }
};

module.exports = {
    pool,
    generateToken,
    generateRefreshToken,
    verifyToken,
    hashPassword,
    comparePassword,
    authenticateToken,
    checkSessionTimeout,
    requireRole,
    requirePermission,
    filterUserData,
    getUserMenu,
    getUserPermissions,
    generateEmailVerificationToken,
    generateVerificationCode,
    simulateEmailVerification,
    verifyEmailCode,
    verifyEmailToken,
    generatePasswordResetToken,
    verifyPasswordResetToken,
    ROLE_MENUS,
    ROLE_PERMISSIONS
};
