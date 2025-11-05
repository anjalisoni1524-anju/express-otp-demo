const Otp = require("../models/otp");

const userHelper = require("../helper/user");
const { validationResult } = require("express-validator");

async function register(req, res) {
  console.log("📨 /register API called");
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        is_success: false,
        status: 400,
        validation_error: errors.array(),
        message: "Invalid request parameters!",
      });
    }
    const { name, email, phone } = req.body;

    // Step 1: Validate inputs
    if (!name || !email || !phone) {
      return res.status(400).json({
        is_succes: false,
        status: 400,
        message: "All fields are required",
      });
    }

    // Step 2: Generate random 6-digit OTP
    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();

    // Step 3: Save or update OTP record in database
    await Otp.findOneAndUpdate(
      { phone },
      { name, email, phone, otp: generatedOtp, createdAt: new Date() },
      { upsert: true, new: true }
    );

    console.log(`📩 OTP for ${phone}: ${generatedOtp}`); // For testing, shows OTP in console

    // Step 4: Send response
    res.status(200).json({
      is_success: true,
      status: 200,
      message: "OTP generated successfully (check console)",
    });
  } catch (error) {
    console.error("❌ Error in /register:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

async function verify(req, res) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        is_success: false,
        status: 400,
        validation_error: errors.array(),
        message: "Invalid request parameters!",
      });
    }

    const { phone, otp } = req.body;

    // Step 1: Validate inputs
    if (!phone || !otp) {
      return res.status(400).json({ message: "Phone and OTP are required" });
    }

    // Step 2: Find OTP record
    const otpRecord = await Otp.findOne({ phone });
    if (!otpRecord) {
      return res.status(404).json({ message: "Phone number not found" });
    }

    // Step 3: Compare OTP
    if (otpRecord.otp !== otp) {
      return res.status(400).json({ message: "Invalid OTP" });
    }

    // Step 4: If OTP is correct, save user in main User table

    await userHelper.insertNewUser(
      otpRecord.name,
      otpRecord.email,
      otpRecord.phone
    );

    // Step 5: Delete OTP record (cleanup)
    await Otp.deleteOne({ phone });

    res
      .status(200)
      .json({ message: "✅ OTP verified and user saved successfully!" });
  } catch (error) {
    console.error("❌ Error in /verify:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

module.exports = {
  register,
  verify,
};
