// import libraries
const express = require('express');
const mongoose = require('mongoose');

const userRoutes = require("./routes/user")

// import models
// initialize app
const app = express();
app.use(express.json()); // to read JSON data from request body
app.use("/user", userRoutes)

// connect to MongoDB
mongoose.connect('mongodb://127.0.0.1:27017/otp_demo')
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.log('❌ Connection Error:', err));



// ✅ Step 6: Start server
app.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
