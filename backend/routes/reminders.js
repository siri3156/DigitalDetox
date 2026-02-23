const express = require('express');
const Reminder = require('../models/Reminder');
const auth = require('../middleware/auth');
const router = express.Router();

// Get all reminders
router.get('/', auth, async (req, res) => {
    try {
        const reminders = await Reminder.find({ user: req.user._id }).sort({ remindAt: 1 });
        res.json(reminders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Create reminder
router.post('/', auth, async (req, res) => {
    try {
        const reminder = new Reminder({
            ...req.body,
            user: req.user._id
        });
        await reminder.save();
        res.status(201).json(reminder);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete reminder
router.delete('/:id', auth, async (req, res) => {
    try {
        const reminder = await Reminder.findOneAndDelete({ _id: req.params.id, user: req.user._id });
        if (!reminder) return res.status(404).json({ message: 'Reminder not found' });
        res.json(reminder);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

module.exports = router;
