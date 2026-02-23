const express = require('express');
const PomodoroSession = require('../models/PomodoroSession');
const User = require('../models/User');
const auth = require('../middleware/auth');
const router = express.Router();

// Save session
router.post('/save', auth, async (req, res) => {
    try {
        const session = new PomodoroSession({
            ...req.body,
            user: req.user._id
        });
        await session.save();

        // Update streak logic (simplified: check if last active was yesterday or today)
        const user = req.user;
        const now = new Date();
        const lastActive = new Date(user.lastActive);

        // Reset or increment streak
        const diffTime = Math.abs(now - lastActive);
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays <= 1) {
            if (diffDays === 1) {
                user.streakCount += 1;
            }
        } else {
            user.streakCount = 1;
        }

        user.lastActive = now;
        await user.save();

        res.status(201).json(session);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get recent sessions
router.get('/', auth, async (req, res) => {
    try {
        const sessions = await PomodoroSession.find({ user: req.user._id })
            .sort({ createdAt: -1 })
            .limit(20);
        res.json(sessions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
