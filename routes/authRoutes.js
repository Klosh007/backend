const express = require("express");
const router = express.Router();
const User = require("../models/User");

/// 📝 REGISTER
router.post("/register", async (req, res) => {
  const { name, email, phone, password } = req.body;

  const existingUser = await User.findOne({ email });

  if (existingUser) {
    return res.json({ message: "User already exists" });
  }

  const newUser = new User({ name, email, phone, password });
  await newUser.save();

  res.json({ message: "Registered successfully" });
});


/// 🔑 LOGIN
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email, password });

  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    user: user,
  });
});

module.exports = router;