import React, { useState, useEffect } from 'react';
import {
    BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
    BarChart3,
    Clock,
    CheckCircle2,
    TrendingUp,
    Download
} from 'lucide-react';
import API from '../api/axios';
import { motion } from 'framer-motion';

const Analytics = () => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const { data } = await API.get('/analytics/summary');
                setData(data);
            } catch (error) {
                console.error("Analytics fetch error:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const focusData = data?.weeklySessions?.map(s => ({
        date: new Date(s._id).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
        minutes: s.totalMinutes
    })) || [];

    const taskData = data?.weeklyTasks?.map(t => ({
        date: new Date(t._id).toLocaleDateString('en-US', { day: 'numeric', month: 'short' }),
        tasks: t.count
    })) || [];

    if (loading) return <div className="h-full flex items-center justify-center">Loading Analytics...</div>;

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Productivity Analytics</h1>
                    <p className="text-slate-500">Insights into your digital detox journey</p>
                </div>
                <button
                    className="btn-secondary flex items-center gap-2"
                    onClick={() => window.print()}
                >
                    <Download size={18} /> Export PDF
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Weekly Focus Time Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="card p-6"
                >
                    <div className="flex items-center gap-2 mb-8">
                        <div className="p-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 rounded-lg">
                            <Clock size={20} />
                        </div>
                        <h3 className="text-lg font-bold">Weekly Focus Time (min)</h3>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={focusData}>
                                <defs>
                                    <linearGradient id="gradientColor" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                />
                                <Area type="monotone" dataKey="minutes" stroke="#0ea5e9" strokeWidth={3} fillOpacity={1} fill="url(#gradientColor)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Weekly Task Completion Chart */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="card p-6"
                >
                    <div className="flex items-center gap-2 mb-8">
                        <div className="p-2 bg-green-100 dark:bg-green-900/30 text-green-600 rounded-lg">
                            <CheckCircle2 size={20} />
                        </div>
                        <h3 className="text-lg font-bold">Daily Task Completion</h3>
                    </div>
                    <div className="h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={taskData}>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}
                                />
                                <Bar dataKey="tasks" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                <div className="card p-6 bg-slate-900 text-white border-none">
                    <TrendingUp className="text-primary-400 mb-4" size={32} />
                    <h4 className="text-slate-400 text-sm font-medium">Monthly Efficiency</h4>
                    <p className="text-3xl font-bold mt-1">84%</p>
                    <p className="text-xs text-slate-500 mt-2">+12% from last month</p>
                </div>
                <div className="card p-6">
                    <Clock className="text-amber-500 mb-4" size={32} />
                    <h4 className="text-slate-500 text-sm font-medium">Deep Work Average</h4>
                    <p className="text-3xl font-bold mt-1">4.2h</p>
                    <p className="text-xs text-slate-500 mt-2">Per day this week</p>
                </div>
                <div className="card p-6">
                    <BarChart3 className="text-indigo-500 mb-4" size={32} />
                    <h4 className="text-slate-500 text-sm font-medium">Screen Time Limit</h4>
                    <p className="text-3xl font-bold mt-1">2h 15m</p>
                    <p className="text-xs text-slate-500 mt-2">Saved 45 min today</p>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
