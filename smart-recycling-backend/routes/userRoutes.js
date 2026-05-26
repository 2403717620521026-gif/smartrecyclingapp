const express = require("express");
const router = express.Router();
const User = require("../models/User");

// @route   POST /api/users
// @desc    Create or login user
// @route   POST /api/users
// @desc    Register or login user with email + password
// @route   POST /api/users
// @desc    Register or login user with email + password
router.post("/", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Check if user already exists
    let user = await User.findOne({ email });

    if (!user) {
      // New user → need name also
      if (!name) {
        return res
          .status(400)
          .json({ message: "Name is required for new user registration" });
      }

      user = await User.create({
        name,
        email,
        password, // NOTE: first version plain text (later we will hash it)
        totalPoints: 0
      });

      return res.status(201).json(user);
    }

    // Existing user → check password
    if (user.password !== password) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // Login success
    return res.status(200).json(user);
  } catch (err) {
    console.error("Error in POST /api/users:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/users
// @desc    Get all users (for leaderboard)
router.get("/", async (req, res) => {
  try {
    const users = await User.find().sort({ totalPoints: -1 });
    return res.status(200).json(users);
  } catch (err) {
    console.error("Error in GET /api/users:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;