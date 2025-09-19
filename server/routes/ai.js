const express = require('express');
const router = express.Router();
const axios = require('axios');
const User = require('../models/User');
const SolvedQuestion = require('../models/SolvedQuestion');

// Solve question using OpenAI API and save to DB
router.post('/solve', async (req, res) => {
  const { uid, question } = req.body;
  try {
    const user = await User.findOne({ uid });
    if (!user) return res.status(404).json({ error: 'User not found' });
    // Call OpenAI API
    const openaiRes = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          { role: 'system', content: 'You are a helpful tutor. Show step-by-step solutions.' },
          { role: 'user', content: question },
        ],
        max_tokens: 512,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );
    const solution = openaiRes.data.choices[0].message.content;
    // Save to DB
    const solved = new SolvedQuestion({ user: user._id, question, solution });
    await solved.save();
    user.solvedQuestions.push(solved._id);
    await user.save();
    res.status(200).json({ solution });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get solved questions for a user
router.get('/history/:uid', async (req, res) => {
  try {
    const user = await User.findOne({ uid: req.params.uid }).populate('solvedQuestions');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ history: user.solvedQuestions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
