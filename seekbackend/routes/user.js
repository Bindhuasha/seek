const express = require('express');
const User = require('../models/User');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// GET: Current user stats
router.get('/stats', verifyToken, async (req, res) => {
  try {
    const { email } = req.user;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({
      points: user.points,
      streak: user.streak,
      accuracy: user.accuracy,
      topicsRead: user.topicsRead
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// GET: Leaderboard top 20
router.get('/leaderboard', verifyToken, async (req, res) => {
  try {
    // Fetch top 20 users sorted by points descending
    const topUsers = await User.find({})
      .sort({ points: -1 })
      .limit(20)
      .select('name points');

    // Map to frontend structure adding an avatar
    const leaderboard = topUsers.map((u, index) => {
      // Create a 2-letter avatar from name
      let avatar = 'U';
      if (u.name) {
        avatar = u.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
      }

      return {
        id: u._id,
        name: u.name,
        points: u.points,
        avatar
      };
    });

    res.json(leaderboard);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
