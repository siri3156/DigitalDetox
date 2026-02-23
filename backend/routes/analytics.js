const express = require('express');
const Task = require('../models/Task');
const PomodoroSession = require('../models/PomodoroSession');
const auth = require('../middleware/auth');
const router = express.Router();

router.get('/summary', auth, async (req, res) => {
    try {
        const userId = req.user._id;

        // Total completed tasks
        const completedTasks = await Task.countDocuments({ user: userId, status: 'Completed' });

        // Pomodoro sessions today
        const startOfToday = new Date();
        startOfToday.setHours(0, 0, 0, 0);
        const pomodoroToday = await PomodoroSession.countDocuments({
            user: userId,
            type: 'Focus',
            createdAt: { $gte: startOfToday }
        });

        // Weekly focus time (last 7 days)
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const weeklySessions = await PomodoroSession.aggregate([
            {
                $match: {
                    user: userId,
                    type: 'Focus',
                    createdAt: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
                    totalMinutes: { $sum: "$duration" },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        // Weekly task completion
        const weeklyTasks = await Task.aggregate([
            {
                $match: {
                    user: userId,
                    status: 'Completed',
                    updatedAt: { $gte: sevenDaysAgo }
                }
            },
            {
                $group: {
                    _id: { $dateToString: { format: "%Y-%m-%d", date: "$updatedAt" } },
                    count: { $sum: 1 }
                }
            },
            { $sort: { _id: 1 } }
        ]);

        res.json({
            metrics: {
                completedTasks,
                pomodoroToday,
                streak: req.user.streakCount || 0
            },
            weeklySessions,
            weeklyTasks
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
