const User = require('../models/userModel');
const { generateToken } = require('../authUtils');
const messages = require('../config/messages.json');

const getUserByEmailAndPassword = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });

        if (user && await user.comparePassword(password)) {
            const token = generateToken({userId: user._id, role: user.role}, process.env.JWT_EXPIRE);
            res.status(200).json({
                username: user.username,
                token
            });
        } else {
            res.status(401).json({ message: messages.AUTH.LOGIN_FAILED });
        }
    } catch (error) {
        res.status(500).json({ message: messages.COMMON.SERVER_ERROR });
    }
};

const addUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        res.status(200).json({ 
            message: messages.AUTH.REGISTER_SUCCESS,
            userId: newUser._id 
        });
    } catch (error) {
        // Handle Duplicate Key Error (Mongo Error 11000)
        if (error.code === 11000) {
            const field = Object.keys(error.keyValue)[0];
            return res.status(400).json({ 
                message: `This ${field} ${messages.AUTH.DUPLICATE_FIELD}` 
            });
        }
        
        // Handle Mongoose Validation Errors
        if (error.name === 'ValidationError') {
            const firstErrorMessage = Object.values(error.errors).map(val => val.message)[0];
            return res.status(400).json({ message: firstErrorMessage });
        }

        res.status(500).json({ message: messages.COMMON.SERVER_ERROR });
    }
};

module.exports = {
    getUserByEmailAndPassword,
    addUser
};