const aiService = require("../services/aiService");

const generateAI = async (req, res) => {
  try {
    const userId = req.user._id;

    const remainingCredits = await aiService.useCredits(userId, 1);

    const fakeResponse = "AI response generated ";

    res.json({
      message: fakeResponse,
      creditsLeft: remainingCredits,
    });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

module.exports = { generateAI };