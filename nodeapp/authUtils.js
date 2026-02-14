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


// We now pass a string like "LEVEL_1" or "LEVEL_3"
const roleValidation = (levelName) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: 'Forbidden: Role not available' });
        }

        const userRole = req.user.role.toLowerCase();
        // Get the array of allowed roles for this specific level (e.g., ["mentor", "researcher"])
        const allowedRoles = config.ROLES[levelName];

        if (allowedRoles && allowedRoles.includes(userRole)) {
            next();
        } else {
            return res.status(403).json({ 
                message: `Forbidden: This action requires ${levelName} access.` 
            });
        }
    };
};

module.exports = {
    generateToken,
    validateToken,
    roleValidation
};