// controllers/authController.js
const User = require('../models/User');
const Otp = require('../models/otp');
const sendEmail = require('../utils/sendEmail');
const crypto = require('crypto');
const MESSAGE = require('../config/messages.json')
const config = require('../config/config.json')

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

        const otp = await Otp.create({user: user._id, otp: randomOtp})

        // 4. Send the Email
        const message = MESSAGE.AUTH.OTP.EMAIL_MESSAGE.replace(/\{otp\}/g, randomOtp).replace(/\{min\}/g, config.OTP.EXPIRE_TIME/60);
        
        await sendEmail({
            email: user.email,
            subject: MESSAGE.AUTH.OTP.EMAIL_SUBJECT,
            message
        });

        res.status(200).json({ success: true, message: "OTP sent to email" });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: MESSAGE.COMMON.SERVER_ERROR });
    }
};

exports.verifyOTP = async (req, res) => {
    try {
        const { email, otp } = req.body;

        const user = await User.findOne({ email });
        const userOtp = await Otp.find({user: user._id})

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        if (!user.otp) {
            return res.status(400).json({ message: "No OTP requested for this user" });
        }

       //  Check if OTP is expired
        if (user.otpExpire < Date.now()) {
            user.otp = undefined;
            user.otpExpire = undefined;
            await user.save();
            
            return res.status(400).json({ message: "OTP has expired" });
        }

        // 4. Check if OTP matches
        if (user.otp !== otp) {
            return res.status(400).json({ message: "Invalid OTP" });
        }

        // 5. Success! Clear the OTP fields so it cannot be used again
        user.otp = undefined;
        user.otpExpire = undefined;
        
        // Optional: Mark user as verified if this is for registration
        user.isVerified = true; 
        
        await user.save();

        res.status(200).json({ 
            success: true, 
            message: "OTP verified successfully. You are now logged in." 
            // You would typically return a JWT token here
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Internal Server Error" });
    }
};