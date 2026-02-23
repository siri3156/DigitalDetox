const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const User = require('./models/User');
const Task = require('./models/Task');
const PomodoroSession = require('./models/PomodoroSession');
const Reminder = require('./models/Reminder');

dotenv.config();

const seed = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        // Clear existing data
        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Task.deleteMany({});
        await PomodoroSession.deleteMany({});
        await Reminder.deleteMany({});

        // Create a demo user
        console.log('Creating demo user...');
        const user = new User({
            username: 'focus_master',
            email: 'demo@example.com',
            password: 'password123',
            streakCount: 5
        });
        await user.save();

        console.log('User created: demo@example.com / password123');

        // Create tasks
        const tasks = [
            { user: user._id, title: 'Drink more water', description: 'At least 2L per day', priority: 'Medium', status: 'Pending', isImportant: false },
            { user: user._id, title: 'Read a book chapter', description: 'Before going to sleep', priority: 'High', status: 'Pending', isImportant: true },
            { user: user._id, title: 'Yoga session', description: '15 mins morning stretch', priority: 'Low', status: 'Completed', isImportant: false },
            { user: user._id, title: 'Complete digital detox app', description: 'Final touches on UI', priority: 'High', status: 'Completed', isImportant: true },
        ];
        await Task.insertMany(tasks);

        // Create pomodoro sessions
        const sessions = [];
        const now = new Date();
        for (let i = 0; i < 7; i++) {
            const date = new Date();
            date.setDate(now.getDate() - i);
            sessions.push({
                user: user._id,
                duration: 25,
                type: 'Focus',
                createdAt: date
            });
            if (i % 2 === 0) {
                sessions.push({
                    user: user._id,
                    duration: 25,
                    type: 'Focus',
                    createdAt: date
                });
            }
        }
        await PomodoroSession.insertMany(sessions);

        // Create reminders
        const reminders = [
            { user: user._id, title: 'Take a break from screen', remindAt: new Date(Date.now() + 3600000) },
            { user: user._id, title: 'Gym session', remindAt: new Date(Date.now() + 7200000) },
        ];
        await Reminder.insertMany(reminders);

        console.log('Database seeded successfully!');
        process.exit();
    } catch (error) {
        console.error('Seeding error:', error);
        process.exit(1);
    }
};

seed();
