const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Assuming you have the User model from the Data Modeler assignment

// In a real application, NEVER hardcode this. It should be in a .env file!
const JWT_SECRET = 'my_super_secret_development_key_123'; 

// ==========================================
// 1. SIGNUP (Register new user)
// ==========================================
const signup = async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // Step 1: Check if a user with this email already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ success: false, error: 'Email already in use' });
        }

        // Step 2: Hash the password
        // 'genSalt(10)' determines the complexity of the hashing algorithm
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Step 3: Save the new user to the database with the HASHED password
        const newUser = await User.create({
            username,
            email,
            passwordHash: hashedPassword 
        });

        // Step 4: Generate a JSON Web Token (JWT)
        // We embed the user's ID into the token's payload
        const token = jwt.sign({ id: newUser._id }, JWT_SECRET, { expiresIn: '1h' });

        res.status(201).json({
            success: true,
            token: token,
            user: { id: newUser._id, username: newUser.username }
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

// ==========================================
// 2. LOGIN (Authenticate existing user)
// ==========================================
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Step 1: Find the user by their email
        const user = await User.findOne({ email });
        if (!user) {
            // We use a generic error message so hackers don't know if the email exists
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        // Step 2: Compare the entered password with the hashed password in the database
        const isMatch = await bcrypt.compare(password, user.passwordHash);
        if (!isMatch) {
            return res.status(401).json({ success: false, error: 'Invalid email or password' });
        }

        // Step 3: If passwords match, generate a new JWT
        const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });

        res.status(200).json({
            success: true,
            token: token,
            user: { id: user._id, username: user.username }
        });

    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};

module.exports = { signup, login };

const jwt = require('jsonwebtoken');
const JWT_SECRET = 'my_super_secret_development_key_123';

const protectRoute = (req, res, next) => {
    let token;

    // Check if the authorization header exists and starts with 'Bearer'
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Extract the token (Format is usually: "Bearer <token_string>")
            token = req.headers.authorization.split(' ')[1];

            // Verify the token using our secret key
            const decodedPayload = jwt.verify(token, JWT_SECRET);

            // Attach the decoded user ID to the request object so the next function can use it
            req.user = { id: decodedPayload.id };

            // Token is valid! Move on to the actual controller function
            next();
        } catch (error) {
            return res.status(401).json({ success: false, error: 'Not authorized, token failed or expired' });
        }
    }

    if (!token) {
        return res.status(401).json({ success: false, error: 'Not authorized, no token provided' });
    }
};

module.exports = { protectRoute };

const express = require('express');
const router = express.Router();
const { signup, login } = require('../controllers/authController');
const { protectRoute } = require('../middleware/authMiddleware');

// Public routes (anyone can access)
router.post('/signup', signup);
router.post('/login', login);

// Protected route (requires a valid JWT in the headers)
router.get('/profile', protectRoute, (req, res) => {
    // Because the middleware ran first, we have access to req.user.id!
    res.status(200).json({ 
        message: 'Welcome to your private profile area!', 
        userId: req.user.id 
    });
});

module.exports = router;