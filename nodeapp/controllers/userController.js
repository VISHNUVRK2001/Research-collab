
const User = require('../models/userModel'); 
const { generateToken } = require('../authUtils'); 
const bcrypt = require('bcrypt'); 

exports.getUserByEmailAndPassword = async (req, res) => {
    try {
        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }
        
        const isMatch = await bcrypt.compare(password, user.password);

        if (isMatch) {
            const token = generateToken(user._id);

            const responseData = {
                username: user.username,
                role: user.role,
                token: token,
                id: user._id
            };
            
            return res.status(200).json(responseData);
        } else {
            return res.status(404).json({ message: "User not found" });
        }

    } catch (error) {
        console.error("Login Error:", error);
        return res.status(500).json({ message: error.message || "An internal server error occurred during login." });
    }
};


exports.addUser = async (req, res) => {
    try {
        let userData = req.body;
        const password = userData.password;

        const hashedPassword = await bcrypt.hash(password, 10);
        
        userData.password = hashedPassword;

        const newUser = await User.create(userData);

        return res.status(200).json({ message: "User registered successfully", userId: newUser._id });

    } catch (error) {
        console.error("Registration Error:", error);
        return res.status(500).json({ message: error.message || "An internal server error occurred during registration." });
    }
};