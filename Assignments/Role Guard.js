// Example from your login/signup controller
const token = jwt.sign(
    { 
        id: user._id, 
        role: user.role // <-- Add the role to the payload here!
    }, 
    JWT_SECRET, 
    { expiresIn: '1h' }
);

const jwt = require('jsonwebtoken');
const JWT_SECRET = 'my_super_secret_development_key_123';

const protectRoute = (req, res, next) => {
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decodedPayload = jwt.verify(token, JWT_SECRET);

            // Attach BOTH the ID and the Role to the request object
            req.user = { 
                id: decodedPayload.id,
                role: decodedPayload.role 
            };
            
            next();
        } catch (error) {
            return res.status(401).json({ success: false, error: 'Not authorized, token failed' });
        }
    }
    if (!token) return res.status(401).json({ success: false, error: 'Not authorized, no token' });
};

// ==========================================
// NEW: The Role Guard Middleware
// ==========================================
// We use the rest operator (...) so we can pass in multiple allowed roles if needed
const authorizeRoles = (...allowedRoles) => {
    return (req, res, next) => {
        // Check if the user's role is NOT in the array of allowed roles
        if (!allowedRoles.includes(req.user.role)) {
            // 403 Forbidden: The client's identity is known, but they don't have access rights
            return res.status(403).json({
                success: false,
                error: `User role '${req.user.role}' is not authorized to access this route.`
            });
        }
        
        // User has the right role, let them through!
        next(); 
    };
};

module.exports = { protectRoute, authorizeRoles };
const express = require('express');
const router = express.Router();
const { deletePost, createPost } = require('../controllers/postController');
const { protectRoute, authorizeRoles } = require('../middleware/authMiddleware');

// Any logged-in user can create a post
router.post('/', protectRoute, createPost);

// ONLY users with the 'admin' role can delete a post
// Notice how the middlewares chain from left to right!
router.delete('/:id', protectRoute, authorizeRoles('admin'), deletePost);

module.exports = router;