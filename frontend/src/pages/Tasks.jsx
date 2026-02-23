import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    LayoutList,
    CheckCircle2,
    AlertCircle,
    X,
    Star
} from 'lucide-react';
import API from '../api/axios';
import TaskCard from '../components/TaskCard';
import { toast } from 'react-toastify';

const Tasks = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filter, setFilter] = useState({ status: '', priority: '', important: false });
    const [search, setSearch] = useState('');

    const [newTask, setNewTask] = useState({
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: '',
        isImportant: false
    });

    const fetchTasks = async () => {
        try {
            const params = {};
            if (filter.status) params.status = filter.status;
            if (filter.priority) params.priority = filter.priority;
            if (filter.important) params.important = true;

            const { data } = await API.get('/tasks', { params });
            setTasks(data);
        } catch (error) {
            toast.error('Failed to fetch tasks');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, [filter]);

    const handleCreateTask = async (e) => {
        e.preventDefault();
        try {
            await API.post('/tasks', newTask);
            toast.success('Task created!');
            setIsModalOpen(false);
            setNewTask({ title: '', description: '', priority: 'Medium', dueDate: '', isImportant: false });
            fetchTasks();
        } catch (error) {
            toast.error('Failed to create task');
        }
    };

    const handleToggleStatus = async (task) => {
        try {
            const newStatus = task.status === 'Completed' ? 'Pending' : 'Completed';
            await API.patch(`/tasks/${task._id}`, { status: newStatus });
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task');
        }
    };

    const handleToggleImportant = async (task) => {
        try {
            await API.patch(`/tasks/${task._id}`, { isImportant: !task.isImportant });
            fetchTasks();
        } catch (error) {
            toast.error('Failed to update task');
        }
    };

    const handleDeleteTask = async (id) => {
        try {
            await API.delete(`/tasks/${id}`);
            setTasks(tasks.filter(t => t._id !== id));
            toast.info('Task deleted');
        } catch (error) {
            toast.error('Failed to delete task');
        }
    };

    const filteredTasks = tasks.filter(t =>
        t.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Your Tasks</h1>
                    <p className="text-slate-500">Manage your daily focus units</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="btn-primary flex items-center justify-center gap-2"
                >
                    <Plus size={20} /> Add New Task
                </button>
            </div>

            {/* Filters and Search */}
            <div className="flex flex-wrap items-center gap-4">
                <div className="relative flex-1 min-w-[200px]">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search tasks..."
                        className="input-field pl-10"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <select
                    className="input-field w-auto"
                    value={filter.priority}
                    onChange={(e) => setFilter({ ...filter, priority: e.target.value })}
                >
                    <option value="">All Priorities</option>
                    <option value="High">High Priority</option>
                    <option value="Medium">Medium Priority</option>
                    <option value="Low">Low Priority</option>
                </select>

                <select
                    className="input-field w-auto"
                    value={filter.status}
                    onChange={(e) => setFilter({ ...filter, status: e.target.value })}
                >
                    <option value="">All Status</option>
                    <option value="Pending">Pending</option>
                    <option value="Completed">Completed</option>
                </select>

                <button
                    onClick={() => setFilter({ ...filter, important: !filter.important })}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all ${filter.important ? 'bg-amber-100 border-amber-300 text-amber-600' : 'bg-white border-slate-200 text-slate-600'
                        }`}
                >
                    <Star size={18} fill={filter.important ? "currentColor" : "none"} /> Important
                </button>
            </div>

            {/* Tasks List */}
            {loading ? (
                <div className="flex justify-center p-20">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    <AnimatePresence mode="popLayout">
                        {filteredTasks.map((task) => (
                            <TaskCard
                                key={task._id}
                                task={task}
                                onToggleStatus={handleToggleStatus}
                                onToggleImportant={handleToggleImportant}
                                onDelete={handleDeleteTask}
                            />
                        ))}
                    </AnimatePresence>
                    {filteredTasks.length === 0 && (
                        <div className="col-span-full py-20 flex flex-col items-center text-slate-400">
                            <LayoutList size={48} className="mb-4 opacity-20" />
                            <p>No tasks found. Time to relax or add a new one!</p>
                        </div>
                    )}
                </div>
            )}

            {/* Create Task Modal */}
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
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 20 }}
                            className="card w-full max-w-lg relative z-10 p-6 md:p-8"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold">Create New Task</h3>
                                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                                    <X size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleCreateTask} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium mb-1">Title</label>
                                    <input
                                        autoFocus
                                        required
                                        type="text"
                                        className="input-field"
                                        placeholder="Task name..."
                                        value={newTask.title}
                                        onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium mb-1">Description (Optional)</label>
                                    <textarea
                                        className="input-field h-24 resize-none"
                                        placeholder="Add details..."
                                        value={newTask.description}
                                        onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Priority</label>
                                        <select
                                            className="input-field"
                                            value={newTask.priority}
                                            onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
                                        >
                                            <option value="Low">Low</option>
                                            <option value="Medium">Medium</option>
                                            <option value="High">High</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium mb-1">Due Date</label>
                                        <input
                                            type="date"
                                            className="input-field"
                                            value={newTask.dueDate}
                                            onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
                                        />
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        id="isImportant"
                                        className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300"
                                        checked={newTask.isImportant}
                                        onChange={(e) => setNewTask({ ...newTask, isImportant: e.target.checked })}
                                    />
                                    <label htmlFor="isImportant" className="text-sm font-medium">Mark as important</label>
                                </div>
                                <button type="submit" className="btn-primary w-full py-3 mt-4">
                                    Add Task
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Tasks;
