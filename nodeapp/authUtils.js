const jwt = require('jsonwebtoken');
const User = require('./models/userModel');
const config = require('./config/config.json'); // Import your config file

const generateToken = (userId, role) => {
    // Note: Use 'asdfghjkl' if following your SRS PDF exactly, 
    // or keep process.env.JWT_SECRET if you have a .env file.
    return jwt.sign({ id: userId, role }, process.env.JWT_SECRET || 'asdfghjkl', {
        expiresIn: process.env.JWT_EXPIRE || '1h'
    });
};

const validateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ message: 'Authentication failed: No token provided' });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'asdfghjkl');
        const user = await User.findById(decoded.id).select('-password');

        if (!user) {
            return res.status(401).json({ message: 'Authentication failed: User not found' });
        }

        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ message: 'Authentication failed: Invalid token' });
    }
};

// --- HIERARCHY LOGIC CHANGE ---
const roleValidation = (requiredLevel) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: 'Forbidden: Role not available' });
        }

        // 1. Get the numeric value of the user's role from config
        // (e.g., if role is "mentor", level is 2)
        const userRole = req.user.role.toLowerCase();
        const userLevel = config.ROLE_LEVELS[userRole] || 0;

        // 2. Hierarchy Check: If userLevel is equal to or higher than requiredLevel
        // Example: Mentor (2) >= Required (1) is TRUE. Researcher (1) >= Required (2) is FALSE.
        if (userLevel >= requiredLevel) {
            next();
        } else {
            return res.status(403).json({ 
                message: 'Forbidden: You do not have the required permissions' 
            });
        }
    };
};

module.exports = {
    generateToken,
    validateToken,
    roleValidation
};