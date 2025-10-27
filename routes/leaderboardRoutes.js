const express = require("express");
const router = express.Router();
const Leaderboard = require("../models/Leaderboard");

// Submit leaderboard
router.post("/", async (req, res) => {
  const { username, email, domain, score, date } = req.body;

  if (!username || !email || !domain || score === undefined) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const entry = new Leaderboard({ username, email, domain, score, date });
    await entry.save();
    res.status(201).json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get leaderboard by domain
router.get("/:domain", async (req, res) => {
  try {
    const leaderboard = await Leaderboard.find({ domain: req.params.domain })
      .sort({ score: -1, date: 1 }); // sort by score descending, then earliest
    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
