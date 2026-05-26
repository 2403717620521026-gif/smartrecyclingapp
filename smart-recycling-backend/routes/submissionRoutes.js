const express = require("express");
const router = express.Router();

const Submission = require("../models/Submission");
const User = require("../models/User");

// waste type → base points (backend sideலயும் map வைத்துரலாம்)
const WASTE_POINTS = {
  plastic: 10,
  paper: 5,
  ewaste: 20,
  metal: 15
};

// @route   POST /api/submissions
// @desc    Create new submission (user proof upload)
router.post("/", async (req, res) => {
  try {
    const { userId, wasteType, quantity, location, imageUrl } = req.body;

    if (!userId || !wasteType || !quantity || !location) {
      return res
        .status(400)
        .json({ message: "userId, wasteType, quantity, location are required" });
    }

    // user existஆ check பண்ணு
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const qty = Number(quantity);
    if (Number.isNaN(qty) || qty <= 0) {
      return res.status(400).json({ message: "Quantity must be positive number" });
    }

    const basePoints = WASTE_POINTS[wasteType];
    if (!basePoints) {
      return res.status(400).json({ message: "Invalid waste type" });
    }

    const points = basePoints * qty;

    const submission = await Submission.create({
      user: user._id,
      wasteType,
      quantity: qty,
      location,
      imageUrl: imageUrl || "",
      points,
      status: "Pending"
    });

    return res.status(201).json(submission);
  } catch (err) {
    console.error("Error in POST /api/submissions:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// @route   GET /api/submissions
// @desc    Get submissions (optionally filter by userId)
router.get("/", async (req, res) => {
  try {
    const { userId, status } = req.query;

    const filter = {};
    if (userId) filter.user = userId;
    if (status) filter.status = status;

    const submissions = await Submission.find(filter)
      .populate("user", "name email totalPoints")
      .sort({ createdAt: -1 });

    return res.status(200).json(submissions);
  } catch (err) {
    console.error("Error in GET /api/submissions:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// @route   PATCH /api/submissions/:id/approve
// @desc    Approve submission + add points to user
router.patch("/:id/approve", async (req, res) => {
  try {
    const submissionId = req.params.id;

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    if (submission.status !== "Pending") {
      return res
        .status(400)
        .json({ message: "Only pending submissions can be approved" });
    }

    // Update user points
    const user = await User.findById(submission.user);
    if (!user) {
      return res.status(404).json({ message: "User not found for this submission" });
    }

    user.totalPoints += submission.points;
    await user.save();

    submission.status = "Approved";
    await submission.save();

    return res.status(200).json({ submission, user });
  } catch (err) {
    console.error("Error in PATCH /api/submissions/:id/approve:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

// @route   PATCH /api/submissions/:id/reject
// @desc    Reject submission
router.patch("/:id/reject", async (req, res) => {
  try {
    const submissionId = req.params.id;

    const submission = await Submission.findById(submissionId);
    if (!submission) {
      return res.status(404).json({ message: "Submission not found" });
    }

    if (submission.status !== "Pending") {
      return res
        .status(400)
        .json({ message: "Only pending submissions can be rejected" });
    }

    submission.status = "Rejected";
    await submission.save();

    return res.status(200).json(submission);
  } catch (err) {
    console.error("Error in PATCH /api/submissions/:id/reject:", err.message);
    return res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;