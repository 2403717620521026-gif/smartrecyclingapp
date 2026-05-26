const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: [2, "Name must be at least 2 characters"]
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minlength: [4, "Password must be at least 4 characters"]
    },
    totalPoints: {
      type: Number,
      default: 0,
      min: [0, "Total points cannot be negative"]
    }
  },
  {
    timestamps: true
  }
);

// index for faster leaderboard queries
userSchema.index({ totalPoints: -1 });

const User = mongoose.model("User", userSchema);

module.exports = User;