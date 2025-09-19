const express = require('express');
const router = express.Router();
const User = require('../models/User');

// Save or update user profile
router.post('/profile', async (req, res) => {
  const { uid, email, displayName, photoURL } = req.body;
  try {
    let user = await User.findOne({ uid });
    if (!user) {
      user = new User({ uid, email, displayName, photoURL });
      await user.save();
    } else {
      user.email = email;
      user.displayName = displayName;
      user.photoURL = photoURL;
      await user.save();
    }
    res.status(200).json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
