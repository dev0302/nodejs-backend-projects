const Question = require("../models/questionModel");
const Team = require("../models/teamModel");

exports.submitQuiz = async (req, res) => {
  try {
    const { teamId, answers } = req.body;
    // answers = [{ questionId, selectedOption }, ...]

    const team = await Team.findOne({ teamId });
    if (!team)
      return res.status(404).json({ success: false, message: "Team not found." });

    const questionIds = answers.map(a => a.questionId);
    const questions = await Question.find({ _id: { $in: questionIds } });

    let score = 0;
    answers.forEach(ans => {
      const q = questions.find(q => q._id.toString() === ans.questionId);
      if (q && q.correctOption === ans.selectedOption) score += 4; // +4 for correct
    });

    // Update team score
    team.score += score;
    await team.save();

    res.status(200).json({
      success: true,
      message: "Quiz submitted successfully.",
      score: score,
      totalScore: team.score
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error submitting quiz.",
      error: err.message
    });
  }
};
