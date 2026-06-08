const express = require('express');
const User = require('../models/User');
const verifyToken = require('../middleware/auth');

const router = express.Router();

// Sync Route: Called after Firebase login/signup to ensure user exists in MongoDB
router.post('/sync', verifyToken, async (req, res) => {
  try {
    const { email, uid, name: firebaseName } = req.user;
    
    let user = await User.findOne({ email });

    if (!user) {
      // Create new user if they don't exist
      const name = req.body.name || firebaseName || 'New User';
      const mobileNumber = req.body.mobileNumber || '';
      user = new User({ 
        name, 
        email, 
        mobileNumber,
        firebaseUid: uid 
      });
      await user.save();
    } else {
      // Update existing user with Firebase UID or mobileNumber if provided
      let isUpdated = false;
      if (!user.firebaseUid) {
        user.firebaseUid = uid;
        isUpdated = true;
      }
      if (req.body.mobileNumber && !user.mobileNumber) {
        user.mobileNumber = req.body.mobileNumber;
        isUpdated = true;
      }
      if (isUpdated) {
        await user.save();
      }
    }

    res.json({ user: { id: user.id, name: user.name, email: user.email } });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
