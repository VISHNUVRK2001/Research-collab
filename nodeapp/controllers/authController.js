// controllers/authController.js
const User = require('../models/userModel');
const Otp = require('../models/otp');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');
const MESSAGE = require('../config/messages.json')
const config = require('../config/config.json');
const { generateToken } = require('../authUtils');
const jwt = require('jsonwebtoken');

exports.sendOTP = async (req, res) => {
    try {
        const { email } = req.body;

        // 1. Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        // 2. Generate a secure 6-digit OTP
        const randomOtp = crypto.randomInt(100000, 999999).toString();
        const userOtp = await Otp.findOneAndUpdate({user: user._id}, {otp: randomOtp}, {new: true})
        if(!userOtp){
            await Otp.create({user: user._id, otp: randomOtp})
        }
        // const otp = await Otp.create({user: user._id, otp: randomOtp})

        // 4. Send the Email
        const message = MESSAGE.AUTH.OTP.EMAIL_MESSAGE.replace(/\{otp\}/g, randomOtp).replace(/\{min\}/g, config.OTP.EXPIRE_TIME/60);
        
        await sendEmail({
            email: user.email,
            subject: MESSAGE.AUTH.OTP.EMAIL_SUBJECT,
            message
        });

        res.status(200).json({ success: true, message: "OTP sent to email" });

    } catch (error) {
        res.status(500).json({ message: MESSAGE.COMMON.SERVER_ERROR });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;
        const user = await User.findOne({ email });
        if (!user) return res.status(404).json({ message: "User not found" });

        const userOtp = await Otp.findOne({ user: user._id });
        if (!userOtp) {
            return res.status(400).json({ message: "OTP expired or not requested." });
        }

        if (userOtp.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        await Otp.deleteOne({ _id: user._id });

        const resetToken = generateToken({ id: user._id, purpose: "password_reset" }, process.env.JWT_OTP_EXPIRE);

        res.status(200).json({ success: true, resetToken });
    } catch (error) {
        res.status(500).json({ message: "Internal Server Error" });
    }
};

exports.resetPassword = async (req, res) => {
    try {
        const { resetToken, newPassword } = req.body;

        if (!resetToken) {
            return res.status(401).json({ message: "Unauthorized. Please verify OTP first." });
        }

        const decoded = jwt.verify(resetToken, process.env.JWT_SECRET);

        // Check if the token is specifically for password reset
        if (decoded.purpose !== "password_reset") {
            return res.status(401).json({ message: "Invalid token purpose" });
        }

        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(404).json({ message: "User no longer exists" });
        }

        user.password = newPassword;
        await user.save();

        res.status(200).json({ success: true, message: "Password updated successfully!" });

    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ message: "Reset session expired. Please request a new OTP." });
        }
        console.log(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};