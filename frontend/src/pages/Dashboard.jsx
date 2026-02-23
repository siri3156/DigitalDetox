import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Flame,
    CheckCircle2,
    Clock,
    TrendingUp,
    Calendar,
    Zap,
    Quote,
    Timer
} from 'lucide-react';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';

const quotes = [
    "The best way to predict the future is to create it.",
    "Deep work is the ability to focus without distraction.",
    "Disconnect to reconnect.",
    "Your focus determines your reality.",
    "Simplicity is the ultimate sophistication."
];

const Dashboard = () => {
    const { user } = useAuth();
    const [data, setData] = useState(null);
    const [quote] = useState(quotes[Math.floor(Math.random() * quotes.length)]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await API.get('/analytics/summary');
                setData(data);
            } catch (error) {
                console.error("Dashboard data fetch error:", error);
            }
        };
        fetchData();
    }, []);

    const stats = [
        { label: 'Completed Tasks', value: data?.metrics?.completedTasks || 0, icon: CheckCircle2, color: 'text-green-500', bg: 'bg-green-100 dark:bg-green-900/20' },
        { label: 'Daily Focus Sessions', value: data?.metrics?.pomodoroToday || 0, icon: Zap, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/20' },
        { label: 'Current Streak', value: user?.streakCount || 0, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-100 dark:bg-orange-900/20', suffix: ' Days' },
    ];

    const chartData = data?.weeklySessions?.map(s => ({
        name: new Date(s._id).toLocaleDateString('en-US', { weekday: 'short' }),
        minutes: s.totalMinutes
    })) || [];

    return (
        <div className="space-y-8">
            <header>
                <motion.h1
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="text-3xl font-bold"
                >
                    Welcome back, {user?.username || 'Focus Mate'}!
                </motion.h1>
                <p className="text-slate-500 mt-1 uppercase tracking-wider text-xs font-semibold">
                    {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        className="card p-6 flex items-center gap-5"
                    >
                        <div className={`w-14 h-14 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center`}>
                            <stat.icon size={28} />
                        </div>
                        <div>
                            <p className="text-slate-500 text-sm font-medium">{stat.label}</p>
                            <h3 className="text-2xl font-bold">
                                {stat.value}{stat.suffix || ''}
                            </h3>
                        </div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Weekly Progress Chart */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="card p-6 lg:col-span-2"
                >
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold flex items-center gap-2">
                            <TrendingUp size={20} className="text-primary-500" />
                            Focus Time (Last 7 Days)
                        </h3>
                    </div>
                    <div className="h-64 w-full">
                        {chartData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData}>
                                    <defs>
                                        <linearGradient id="colorMinutes" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Area type="monotone" dataKey="minutes" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#colorMinutes)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex items-center justify-center text-slate-400">
                                Start your first session to see data here
                            </div>
                        )}
                    </div>
                </motion.div>

                {/* Motivational Quote & Quick Actions */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="card p-6 bg-primary-600 text-white border-none overflow-hidden relative"
                    >
                        <Quote className="absolute -right-2 -bottom-2 opacity-10 w-24 h-24" />
                        <div className="relative z-10">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                Daily Inspiration
                            </h3>
                            <p className="italic text-primary-50 leading-relaxed">
                                "{quote}"
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 }}
                        className="card p-6"
                    >
                        <h3 className="text-lg font-bold mb-4">Quick Focus</h3>
                        <p className="text-slate-500 text-sm mb-6">
                            Ready for a productive session? Just hit start.
                        </p>
                        <button
                            onClick={() => window.location.href = '/pomodoro'}
                            className="w-full btn-primary py-3 flex items-center justify-center gap-2"
                        >
                            Start Timer <Timer size={20} />
                        </button>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
