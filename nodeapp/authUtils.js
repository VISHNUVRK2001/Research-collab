const jwt = require('jsonwebtoken');
const User = require('./models/userModel');
const config = require('./config/config.json');

const secretKey = process.env.JWT_SECRET || '';

const generateToken = (payload, expiresIn) => {
    return jwt.sign(payload, secretKey, { expiresIn });
};

const validateToken = async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) return res.status(401).json({ message: 'No token provided' });

    try {
        const decoded = jwt.verify(token, secretKey);
        console.log(decoded);
        const user = await User.findById(decoded.userId).select('-password');
        if (!user) return res.status(401).json({ message: 'User not found' });
        
        req.user = user;
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Token session expired. Please login again." });
        }
        return res.status(401).json({ message: 'Invalid token' });
    }
};

const roleValidation = (levelName) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: 'Role not found' });
        }

        const userRole = req.user.role.toLowerCase();
        const allowedRoles = config.ROLES[levelName]; // Get array: ["mentor"] or ["mentor", "researcher"]
        console.log(allowedRoles, userRole);
        if (allowedRoles && allowedRoles.includes(userRole)) {
            next();
        } else {
            return res.status(403).json({ message: `Access denied for ${levelName}` });
        }
    };
};

module.exports = { generateToken, validateToken, roleValidation };