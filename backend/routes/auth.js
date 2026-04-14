const express = require('express');
const { 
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
} = require('../controllers/authController');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Public routes (no authentication required)
router.post('/register', registerUser);
router.post('/verify-email', verifyEmail);
router.post('/login', loginUser);
router.post('/refresh-token', refreshToken);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// Protected routes (authentication required)
router.get('/me', authenticateToken, getCurrentUser);
router.put('/profile', authenticateToken, updateProfile);
router.put('/change-password', authenticateToken, changePassword);
router.post('/logout', authenticateToken, logoutUser);

module.exports = router;
