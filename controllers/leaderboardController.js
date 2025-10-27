const Leaderboard = require("../models/Leaderboard");
const User = require("../models/User");

exports.getLeaderboard = async (req, res) => {
  try {
    const domain = req.params.domain;
    const leaderboard = await Leaderboard.find({ domain })
      .sort({ score: -1 })
      .limit(10)
      .populate("user", "name email");
    res.json(leaderboard);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
