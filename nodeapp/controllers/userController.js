const User = require('../models/userModel');
const { generateToken } = require('../authUtils');


const getUserByEmailAndPassword = async (req, res) => {
    try {
        const { email, password } = req.body;

       
        const user = await User.findOne({ email });

        // If user exists, use the comparePassword method we added to the Schema
        if(!user){
            return res.status(404).json({message: 'User not found'})
        }
        // if (await user.comparePassword(password)) {
        //     const token = generateToken(user._id, user.role);
            
        //     res.status(200).json({
        //         username: user.username,
        //         role: user.role,
        //         token,
        //         id: user._id
        //     });
        // } else {
        //     res.status(401).json({ message: 'Invalid email or password' });
        // }
        res.status(200).json({
            username: user.username,
            role: user.role,
            token,
            id: user._id
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({ message: error.message });
    }
};

const addUser = async (req, res) => {
    try {
        const newUser = await User.create(req.body);
        
        res.status(200).json({ 
            message: 'User registered successfully',
            userId: newUser._id 
        });
    } catch (error) {
        //  Duplicate Key Error (code 11000)
        if (error.code === 11000) {
            const field = Object.keys(error.keyValue)[0];
            return res.status(400).json({ message: `This ${field} is already registered.` });
        }
        
        // Handle Validation Errors (e.g., wrong role, short password, invalid email)
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return res.status(400).json({ message: messages[0] });
        }

        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getUserByEmailAndPassword,
    addUser
};