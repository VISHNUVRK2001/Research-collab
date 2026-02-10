const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const mobileRegex = /^\d{10}$/; 

const UserSchema = new Schema({
    username: {
        type: String,
        required: [true, 'Username is required.'],
        unique: true,
        trim: true 
    },
    
    email: {
        type: String,
        required: [true, 'Email is required.'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [emailRegex, 'Please fill a valid email address.']
    },
    
    mobile: {
        type: String,
        required: [true, 'Mobile number is required.'],
        unique: true,
        trim: true,
        match: [mobileRegex, 'Mobile number must be exactly 10 digits.'] 
    },
    
    password: {
        type: String,
        required: [true, 'Password is required.'],
        minlength: [6, 'Password must be at least 6 characters long.']
    },
    
    role: {
        type: String,
        required: [true, 'Role is required.'],
        enum: {
            values: ['Researcher', 'Mentor'],
            message: '{VALUE} is not a valid role. Role must be Researcher or Mentor.'
        },
        trim: true
    }
}, {
    timestamps: true 
});

module.exports = mongoose.model('User', UserSchema);