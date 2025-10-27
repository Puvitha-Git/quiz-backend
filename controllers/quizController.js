const Quiz = require("../models/Quiz");
const Leaderboard = require("../models/Leaderboard");

exports.getQuizzesByDomain = async (req, res) => {
  try {
    const domain = req.params.domain;
    const quizzes = await Quiz.find({ domain }).select("-correctAnswer"); // hide answers
    res.json(quizzes);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.submitQuiz = async (req, res) => {
  try {
    const { userId, domain, answers } = req.body;

    const quizzes = await Quiz.find({ domain });
    let score = 0;

    quizzes.forEach((quiz, index) => {
      if (answers[index] === quiz.correctAnswer) score++;
    });

    const leaderboardEntry = await Leaderboard.create({
      user: userId,
      domain,
      score,
      totalQuestions: quizzes.length
    });

    res.json({ message: "Quiz submitted", score, total: quizzes.length });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
