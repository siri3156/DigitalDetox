import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Bell,
    Plus,
    Trash2,
    Clock,
    Calendar,
    X,
    Settings
} from 'lucide-react';
import API from '../api/axios';
import { format } from 'date-fns';
import { toast } from 'react-toastify';

const Reminders = () => {
    const [reminders, setReminders] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [newReminder, setNewReminder] = useState({
        title: '',
        remindAt: ''
    });

    const fetchReminders = async () => {
        try {
            const { data } = await API.get('/reminders');
            setReminders(data);
        } catch (error) {
            toast.error('Failed to fetch reminders');
        }
    };

    useEffect(() => {
        fetchReminders();

        // Request notification permission
        if ("Notification" in window) {
            Notification.requestPermission();
        }
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            await API.post('/reminders', newReminder);
            toast.success('Reminder set!');
            setIsModalOpen(false);
            setNewReminder({ title: '', remindAt: '' });
            fetchReminders();
        } catch (error) {
            toast.error('Failed to create reminder');
        }
    };

    const handleDelete = async (id) => {
        try {
            await API.delete(`/reminders/${id}`);
            setReminders(reminders.filter(r => r._id !== id));
            toast.info('Reminder removed');
        } catch (error) {
            toast.error('Failed to delete reminder');
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Reminders</h1>
                    <p className="text-slate-500">Gentle nudges for your important tasks</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn-primary flex items-center gap-2"
                >
                    <Plus size={20} /> Add Reminder
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence>
                    {reminders.map((reminder) => (
                        <motion.div
                            key={reminder._id}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="card p-6 border-l-4 border-l-primary-500"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-primary-50 dark:bg-primary-900/20 text-primary-600 rounded-lg">
                                    <Bell size={20} />
                                </div>
                                <button
                                    onClick={() => handleDelete(reminder._id)}
                                    className="text-slate-300 hover:text-red-500 transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            </div>

                            <h3 className="font-bold text-lg mb-2">{reminder.title}</h3>

                            <div className="flex flex-col gap-2 mt-4">
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Calendar size={14} />
                                    {format(new Date(reminder.remindAt), 'MMM d, yyyy')}
                                </div>
                                <div className="flex items-center gap-2 text-sm text-slate-500">
                                    <Clock size={14} />
                                    {format(new Date(reminder.remindAt), 'HH:mm')}
                                </div>
                            </div>

                            {!reminder.isSent ? (
                                <div className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-2 py-1 rounded-md">
                                    <div className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
                                    Upcoming
                                </div>
                            ) : (
                                <div className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-slate-100 px-2 py-1 rounded-md">
                                    Sent
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                {reminders.length === 0 && (
                    <div className="col-span-full py-20 card border-dashed border-2 bg-transparent flex flex-col items-center justify-center text-slate-400">
                        <Settings size={48} className="mb-4 opacity-10 animate-spin-slow" />
                        <p>No active reminders. Stay present!</p>
                    </div>
                )}
            </div>

            {/* Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="card w-full max-w-md relative z-10 p-6 md:p-8"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold">New Reminder</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleCreate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Reminder Label</label>
                                    <input
                                        required
                                        type="text"
                                        className="input-field"
                                        placeholder="E.g., Take a walk..."
                                        value={newReminder.title}
                                        onChange={(e) => setNewReminder({ ...newReminder, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">When?</label>
                                    <input
                                        required
                                        type="datetime-local"
                                        className="input-field"
                                        value={newReminder.remindAt}
                                        onChange={(e) => setNewReminder({ ...newReminder, remindAt: e.target.value })}
                                    />
                                </div>
                                <button type="submit" className="btn-primary w-full py-3 mt-4">
                                    Set Reminder
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Reminders;
