const express = require("express");
const router = express.Router();
const Quiz = require("../models/Quiz");

// Get quizzes by domain
router.get("/:domain", async (req, res) => {
  try {
    const quizzes = await Quiz.find({ domain: req.params.domain });
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
