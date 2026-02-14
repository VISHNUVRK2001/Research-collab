const mongoose = require('mongoose');
const config = require('../config/config.json')

const otpSchema = new mongoose.Schema({
    user: { 
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true 
    },
    otp: { type: String, required: true  },
    createdAt: { type: Date, default: Date.now, expires: config.OTP.EXPIRE_TIME }
});

module.exports = mongoose.model('Otp', otpSchema);