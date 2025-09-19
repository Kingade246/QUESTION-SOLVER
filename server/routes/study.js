const express = require('express');
const router = express.Router();
const StudyLog = require('../models/StudyLog');
const User = require('../models/User');

// Start a study session
router.post('/start', async (req, res) => {
  const { uid, startTime } = req.body;
  try {
    const user = await User.findOne({ uid });
    if (!user) return res.status(404).json({ error: 'User not found' });
    const log = new StudyLog({ user: user._id, startTime });
    await log.save();
    user.studyLogs.push(log._id);
    await user.save();
    res.status(200).json({ log });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Stop a study session
router.post('/stop', async (req, res) => {
  const { logId, endTime } = req.body;
  try {
    const log = await StudyLog.findById(logId);
    if (!log) return res.status(404).json({ error: 'Log not found' });
    log.endTime = endTime;
    log.duration = Math.round((new Date(endTime) - new Date(log.startTime)) / 60000); // minutes
    await log.save();
    res.status(200).json({ log });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get study logs for a user
router.get('/logs/:uid', async (req, res) => {
  try {
    const user = await User.findOne({ uid: req.params.uid }).populate('studyLogs');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.status(200).json({ logs: user.studyLogs });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
