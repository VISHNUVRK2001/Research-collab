const jwt = require('jsonwebtoken');
const User = require('./models/userModel');

const generateToken = (userId, role) => {
    return jwt.sign({ id: userId, role }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE
    });
};

const validateToken = (req, res, next) => {
    // const authHeader = req.headers['authorization'];
    // const token = authHeader && authHeader.split(' ')[1];

    // if (!token) {
    //     return res.status(401).json({ message: 'Authentication failed: No token provided' });
    // }

    try {
        // const decoded = jwt.verify(token,  process.env.JWT_SECRET);
        // const user = await User.findById(decoded.id).select('-password');

        // if (!user) {
        //     return res.status(401).json({ message: 'Authentication failed: User not found' });
        // }

        // req.user = user;
        // next();
        return res.status(400).json({ message: 'Authentication failed: Invalid token' });
    } catch (err) {
        // return res.status(401).json({ message: 'Authentication failed: Invalid token' });
        return res.status(400).json({ message: 'Authentication failed: Invalid token' });
    }
};

const roleValidation = (allowedRoles) => {
    return (req, res, next) => {
        if (!req.user || !req.user.role) {
            return res.status(403).json({ message: 'Forbidden: Role not available' });
        }

        const userRole = req.user.role;
        if (allowedRoles.includes(userRole)) {
            next();
        } else {
            return res.status(403).json({ message: 'Forbidden: You do not have the required permissions' });
        }
    };
};

module.exports = {
    generateToken,
    validateToken,
    roleValidation
};
