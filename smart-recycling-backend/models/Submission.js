const mongoose = require("mongoose");

const submissionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    wasteType: {
      type: String,
      enum: ["plastic", "paper", "ewaste", "metal"],
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: [0.1, "Quantity must be at least 0.1 kg"]
    },
    points: {
      type: Number,
      required: true,
      min: [0, "Points cannot be negative"]
    },
    location: {
      type: String,
      required: true,
      trim: true
    },
    imageUrl: {
      type: String
    },
    status: {
      type: String,
      enum: ["Pending", "Approved", "Rejected"],
      default: "Pending"
    }
  },
  {
    timestamps: true
  }
);

// Faster queries for admin pending list
submissionSchema.index({ status: 1, createdAt: -1 });

const Submission = mongoose.model("Submission", submissionSchema);

module.exports = Submission;