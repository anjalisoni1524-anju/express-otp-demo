const mongoose = require('mongoose');

// Create OTP Schema (Blueprint for OTP collection)
const otpSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String, // ✅ Added phone field
  otp: String,
  createdAt: { type: Date, default: Date.now, expires: 300 } // auto-delete after 5 minutes
});

// Export the model so we can use it in app.js

const Otp = mongoose.model('otp', otpSchema);
module.exports = Otp;