const { 
    pool, 
    hashPassword, 
    comparePassword,
    generateToken,
    generateRefreshToken,
    simulateEmailVerification,
    verifyEmailCode,
    verifyEmailToken,
    generatePasswordResetToken,
    verifyPasswordResetToken,
    getUserMenu,
    getUserPermissions
} = require('../middleware/auth');

// Input validation
const validateRegistration = (userData) => {
    const errors = [];
    
    if (!userData.email || !userData.email.includes('@')) {
        errors.push('Valid email is required');
    }
    
    if (!userData.password || userData.password.length < 8) {
        errors.push('Password must be at least 8 characters long');
    }
    
    if (!userData.first_name || userData.first_name.trim().length < 2) {
        errors.push('First name must be at least 2 characters long');
    }
    
    if (!userData.last_name || userData.last_name.trim().length < 2) {
        errors.push('Last name must be at least 2 characters long');
    }
    
    if (!userData.role || !['super_admin', 'project_manager', 'engineering_lead', 'scm_manager', 'procurement_staff', 'sales_marketing', 'finance_accounting', 'operations_maintenance', 'legal', 'government_relation', 'environmental_social', 'epc_contractor', 'client_stakeholder', 'vendor_supplier'].includes(userData.role)) {
        errors.push('Valid role is required');
    }
    
    if (!userData.department || !['Sales & Marketing', 'Engineering', 'OPS/Project', 'SCM', 'O&M', 'Commercial', 'Legal', 'F&A', 'Gov\'t Relation', 'E&S', 'Management'].includes(userData.department)) {
        errors.push('Valid department is required');
    }
    
    return errors;
};

// User Registration
const registerUser = async (req, res) => {
    try {
        const {
            email,
            password,
            first_name,
            last_name,
            role,
            department,
            job_title,
            phone
        } = req.body;

        // Validate input
        const validationErrors = validateRegistration(req.body);
        if (validationErrors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors: validationErrors
            });
        }

        // Check if user already exists
        const [existingUsers] = await pool.execute(
            'SELECT id FROM users_profile WHERE email = ?',
            [email]
        );

        if (existingUsers.length > 0) {
            return res.status(409).json({
                success: false,
                message: 'User with this email already exists'
            });
        }

        // Hash password
        const hashedPassword = await hashPassword(password);

        // Insert new user
        const [result] = await pool.execute(
            `INSERT INTO users_profile 
             (email, password, first_name, last_name, role, department, job_title, phone, is_active) 
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [email, hashedPassword, first_name, last_name, role, department, job_title || null, phone || null, true]
        );

        // Send verification email (simulation)
        const emailVerification = simulateEmailVerification(email);

        // Generate JWT token
        const newUser = {
            id: result.insertId,
            email,
            first_name,
            last_name,
            role,
            department,
            job_title,
            phone
        };

        const token = generateToken(newUser);
        const menu = getUserMenu(role);
        const permissions = getUserPermissions(role);

        res.status(201).json({
            success: true,
            message: 'User registered successfully. Please check your email for verification.',
            data: {
                user: {
                    id: newUser.id,
                    email: newUser.email,
                    first_name: newUser.first_name,
                    last_name: newUser.last_name,
                    role: newUser.role,
                    department: newUser.department,
                    job_title: newUser.job_title,
                    phone: newUser.phone,
                    is_active: true
                },
                token,
                menu,
                permissions,
                emailVerification
            }
        });

    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during registration'
        });
    }
};

// Verify Email
const verifyEmail = async (req, res) => {
    try {
        const { email, verification_code } = req.body;

        if (!email || !verification_code) {
            return res.status(400).json({
                success: false,
                message: 'Email and verification code are required'
            });
        }

        // Verify the code (simulation)
        const verificationResult = verifyEmailCode(email, verification_code);
        
        if (!verificationResult.success) {
            return res.status(400).json({
                success: false,
                message: verificationResult.message
            });
        }

        // Update user verification status in database
        const [result] = await pool.execute(
            'UPDATE users_profile SET is_active = 1 WHERE email = ?',
            [email]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'Email verified successfully'
        });

    } catch (error) {
        console.error('Email verification error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during email verification'
        });
    }
};

// User Login with Enhanced Security
const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email and password are required'
            });
        }

        // Find user by email
        const [users] = await pool.execute(
            'SELECT * FROM users_profile WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        const user = users[0];

        // Check if user is active (email verified)
        if (user.is_active !== 1) {
            return res.status(401).json({
                success: false,
                message: 'Please verify your email before logging in'
            });
        }

        // Compare password with bcrypt
        const isPasswordValid = await comparePassword(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Invalid email or password'
            });
        }

        // Generate JWT tokens with session timeout (1 hour)
        const token = generateToken(user);
        const refreshToken = generateRefreshToken(user);

        // Get user menu and permissions
        const menu = getUserMenu(user.role);
        const permissions = getUserPermissions(user.role);

        // Update last login time in database
        await pool.execute(
            'UPDATE users_profile SET last_login = NOW() WHERE id = ?',
            [user.id]
        );

        res.json({
            success: true,
            message: 'Login successful',
            data: {
                token,
                refreshToken,
                expiresIn: '1h', // Session timeout
                user: {
                    id: user.id,
                    email: user.email,
                    first_name: user.first_name,
                    last_name: user.last_name,
                    full_name: `${user.first_name} ${user.last_name}`,
                    role: user.role,
                    department: user.department,
                    job_title: user.job_title,
                    phone: user.phone,
                    is_active: user.is_active
                },
                token,
                menu,
                permissions,
                stats: {
                    assigned_projects: projectCount[0].count,
                    assigned_tasks: taskCount[0].count
                }
            }
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during login'
        });
    }
};

// Get Current User Profile
const getCurrentUser = async (req, res) => {
    try {
        const userId = req.user.id;

        // Get user details with optimized query
        const [users] = await pool.execute(
            'SELECT id, email, first_name, last_name, role, department, job_title, phone, is_active, created_at FROM users_profile WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const user = users[0];
        const menu = getUserMenu(user.role);
        const permissions = getUserPermissions(user.role);

        // Get user's recent activities
        const [activities] = await pool.execute(
            'SELECT action, entity_type, created_at FROM activity_log WHERE user_id = ? ORDER BY created_at DESC LIMIT 10',
            [userId]
        );

        res.json({
            success: true,
            data: {
                user: {
                    ...user,
                    full_name: `${user.first_name} ${user.last_name}`
                },
                menu,
                permissions,
                recent_activities: activities
            }
        });

    } catch (error) {
        console.error('Get current user error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Update User Profile
const updateProfile = async (req, res) => {
    try {
        const userId = req.user.id;
        const { first_name, last_name, job_title, phone } = req.body;

        // Validate input
        const errors = [];
        if (!first_name || first_name.trim().length < 2) {
            errors.push('First name must be at least 2 characters long');
        }
        if (!last_name || last_name.trim().length < 2) {
            errors.push('Last name must be at least 2 characters long');
        }

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors
            });
        }

        // Update user profile
        const [result] = await pool.execute(
            'UPDATE users_profile SET first_name = ?, last_name = ?, job_title = ?, phone = ? WHERE id = ?',
            [first_name, last_name, job_title || null, phone || null, userId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Get updated user data
        const [updatedUsers] = await pool.execute(
            'SELECT id, email, first_name, last_name, role, department, job_title, phone, is_active FROM users_profile WHERE id = ?',
            [userId]
        );

        const updatedUser = updatedUsers[0];

        res.json({
            success: true,
            message: 'Profile updated successfully',
            data: {
                user: {
                    ...updatedUser,
                    full_name: `${updatedUser.first_name} ${updatedUser.last_name}`
                }
            }
        });

    } catch (error) {
        console.error('Update profile error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Change Password
const changePassword = async (req, res) => {
    try {
        const userId = req.user.id;
        const { current_password, new_password, confirm_password } = req.body;

        // Validate input
        if (!current_password || !new_password || !confirm_password) {
            return res.status(400).json({
                success: false,
                message: 'All password fields are required'
            });
        }

        if (new_password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'New password must be at least 8 characters long'
            });
        }

        if (new_password !== confirm_password) {
            return res.status(400).json({
                success: false,
                message: 'New password and confirmation do not match'
            });
        }

        // Get current password
        const [users] = await pool.execute(
            'SELECT password FROM users_profile WHERE id = ?',
            [userId]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Verify current password
        const isCurrentPasswordValid = await comparePassword(current_password, users[0].password);
        
        if (!isCurrentPasswordValid) {
            return res.status(400).json({
                success: false,
                message: 'Current password is incorrect'
            });
        }

        // Hash new password
        const hashedNewPassword = await hashPassword(new_password);

        // Update password
        await pool.execute(
            'UPDATE users_profile SET password = ? WHERE id = ?',
            [hashedNewPassword, userId]
        );

        res.json({
            success: true,
            message: 'Password changed successfully'
        });

    } catch (error) {
        console.error('Change password error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error'
        });
    }
};

// Logout (client-side token removal)
const logoutUser = (req, res) => {
    res.json({
        success: true,
        message: 'Logout successful'
    });
};

// Refresh Token
const refreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.body;

        if (!refreshToken) {
            return res.status(400).json({
                success: false,
                message: 'Refresh token is required'
            });
        }

        // Verify refresh token
        const decoded = jwt.verify(refreshToken, process.env.JWT_SECRET);
        
        if (decoded.type !== 'refresh') {
            return res.status(401).json({
                success: false,
                message: 'Invalid refresh token'
            });
        }

        // Find user by email
        const [users] = await pool.execute(
            'SELECT * FROM users_profile WHERE email = ?',
            [decoded.email]
        );

        if (users.length === 0) {
            return res.status(401).json({
                success: false,
                message: 'User not found'
            });
        }

        const user = users[0];

        // Generate new tokens
        const newToken = generateToken(user);
        const newRefreshToken = generateRefreshToken(user);

        res.json({
            success: true,
            message: 'Token refreshed successfully',
            data: {
                token: newToken,
                refreshToken: newRefreshToken,
                expiresIn: '1h'
            }
        });

    } catch (error) {
        console.error('Refresh token error:', error);
        res.status(401).json({
            success: false,
            message: 'Invalid or expired refresh token'
        });
    }
};

// Forgot Password
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email is required'
            });
        }

        // Find user by email
        const [users] = await pool.execute(
            'SELECT * FROM users_profile WHERE email = ?',
            [email]
        );

        if (users.length === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Generate password reset token
        const resetToken = generatePasswordResetToken(email);

        // Simulate sending reset email
        console.log(`[PASSWORD RESET] Reset email sent to: ${email}`);
        console.log(`[PASSWORD RESET] Reset token: ${resetToken}`);

        res.json({
            success: true,
            message: 'Password reset email sent',
            data: {
                resetToken: resetToken // In production, this would be sent via email
            }
        });

    } catch (error) {
        console.error('Forgot password error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during password reset request'
        });
    }
};

// Reset Password
const resetPassword = async (req, res) => {
    try {
        const { token, newPassword } = req.body;

        if (!token || !newPassword) {
            return res.status(400).json({
                success: false,
                message: 'Token and new password are required'
            });
        }

        // Verify reset token
        const tokenData = verifyPasswordResetToken(token);
        
        if (!tokenData.success) {
            return res.status(401).json({
                success: false,
                message: tokenData.message
            });
        }

        // Validate new password
        if (newPassword.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password must be at least 8 characters long'
            });
        }

        // Hash new password
        const hashedPassword = await hashPassword(newPassword);

        // Update password in database
        const [result] = await pool.execute(
            'UPDATE users_profile SET password = ? WHERE email = ?',
            [hashedPassword, tokenData.data.email]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        res.json({
            success: true,
            message: 'Password reset successfully'
        });

    } catch (error) {
        console.error('Reset password error:', error);
        res.status(500).json({
            success: false,
            message: 'Internal server error during password reset'
        });
    }
};

module.exports = {
    registerUser,
    verifyEmail,
    loginUser,
    getCurrentUser,
    updateProfile,
    changePassword,
    logoutUser,
    refreshToken,
    forgotPassword,
    resetPassword
};
