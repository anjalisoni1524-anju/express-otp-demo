const mongoose = require ('mongoose');

// Create schema for verified users
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true, // must be provided
    },
    email: {
        type: String,
        required: true,
        unique: true, // no 2 users can have same email
    },
    phone: {
        type: String,
        required: true,
        unique: true, // no 2 users can have same number
    },
    createdAt: {
        type: Date,
        default: Date.now, // store the time when user is added
    },
}, {timestamps: true});

// Create and export model
const User = mongoose.model('user', userSchema);
module.exports = User;
