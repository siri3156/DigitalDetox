import React from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle2,
    Circle,
    Trash2,
    Flag,
    Calendar,
    Star
} from 'lucide-react';
import { format } from 'date-fns';

const TaskCard = ({ task, onToggleStatus, onToggleImportant, onDelete }) => {
    const priorityColors = {
        High: 'text-red-500 bg-red-100 dark:bg-red-900/20',
        Medium: 'text-amber-500 bg-amber-100 dark:bg-amber-900/20',
        Low: 'text-green-500 bg-green-100 dark:bg-green-900/20'
    };

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={`card p-4 flex items-start gap-4 ${task.status === 'Completed' ? 'opacity-60' : ''}`}
        >
            <button
                onClick={() => onToggleStatus(task)}
                className="mt-1 text-slate-400 hover:text-primary-500 transition-colors"
            >
                {task.status === 'Completed' ? (
                    <CheckCircle2 className="text-primary-500" size={24} />
                ) : (
                    <Circle size={24} />
                )}
            </button>

            <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                    <h4 className={`font-semibold truncate ${task.status === 'Completed' ? 'line-through' : ''}`}>
                        {task.title}
                    </h4>
                    <button
                        onClick={() => onToggleImportant(task)}
                        className={`${task.isImportant ? 'text-amber-400' : 'text-slate-300'} hover:scale-110 transition-transform`}
                    >
                        <Star size={18} fill={task.isImportant ? "currentColor" : "none"} />
                    </button>
                </div>

                {task.description && (
                    <p className="text-slate-500 text-sm line-clamp-2 mb-3">
                        {task.description}
                    </p>
                )}

                <div className="flex flex-wrap items-center gap-3">
                    <span className={`text-[10px] uppercase tracking-wider font-bold px-2 py-1 rounded-md ${priorityColors[task.priority]}`}>
                        {task.priority}
                    </span>

                    {task.dueDate && (
                        <span className="flex items-center gap-1 text-xs text-slate-400 font-medium">
                            <Calendar size={12} />
                            {format(new Date(task.dueDate), 'MMM d, yyyy')}
                        </span>
                    )}
                </div>
            </div>

            <button
                onClick={() => onDelete(task._id)}
                className="text-slate-300 hover:text-red-500 transition-colors p-2"
            >
                <Trash2 size={18} />
            </button>
        </motion.div>
    );
};

export default TaskCard;
