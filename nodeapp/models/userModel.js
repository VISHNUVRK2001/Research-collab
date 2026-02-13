const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const messages = require('../config/messages.json');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, messages.AUTH.VALIDATION.USERNAME_REQ],
        unique: true,
        trim: true
    },
    email: {
        type: String,
        required: [true, messages.AUTH.VALIDATION.EMAIL_REQ],
        unique: true,
        lowercase: true,
        trim: true,
        match: [
            /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/, 
            messages.AUTH.VALIDATION.EMAIL_INVALID
        ]
    },
    mobile: {
        type: String,
        required: [true, messages.AUTH.VALIDATION.MOBILE_REQ],
        unique: true,
        match: [/^[0-9]{10}$/, messages.AUTH.VALIDATION.MOBILE_INVALID]
    },
    password: {
        type: String,
        required: [true, messages.AUTH.VALIDATION.PASSWORD_REQ],
        minlength: [6, messages.AUTH.VALIDATION.PASSWORD_MIN],
    },
    role: {
        type: String,
        required: [true, messages.AUTH.VALIDATION.ROLE_REQ],
        enum: {
            values: ['mentor', 'researcher'],
            // {VALUE} is a special Mongoose placeholder
            message: `{VALUE} ${messages.AUTH.VALIDATION.ROLE_INVALID}`
        }
    }
}, { timestamps: true });

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
        next();
    } catch (err) {
        next(err);
    }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);