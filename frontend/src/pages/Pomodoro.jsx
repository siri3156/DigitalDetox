import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Play,
    Pause,
    RotateCcw,
    Coffee,
    Brain,
    Volume2,
    VolumeX,
    Maximize2,
    Minimize2,
    Info
} from 'lucide-react';
import API from '../api/axios';
import { toast } from 'react-toastify';

const quotes = [
    "Focus on being productive instead of busy.",
    "Your mind is for having ideas, not holding them.",
    "Done is better than perfect.",
    "The screen is a tool, not a destination.",
    "Quiet the mind, and the soul will speak."
];

const Pomodoro = () => {
    const [minutes, setMinutes] = useState(25);
    const [seconds, setSeconds] = useState(0);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('Focus'); // Focus or Break
    const [isDetoxMode, setIsDetoxMode] = useState(false);
    const [isSoundEnabled, setIsSoundEnabled] = useState(true);
    const [quote] = useState(quotes[Math.floor(Math.random() * quotes.length)]);

    const timerRef = useRef(null);
    const audioRef = useRef(new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3'));

    useEffect(() => {
        if (isActive) {
            timerRef.current = setInterval(() => {
                if (seconds > 0) {
                    setSeconds(seconds - 1);
                } else if (minutes > 0) {
                    setMinutes(minutes - 1);
                    setSeconds(59);
                } else {
                    handleTimerComplete();
                }
            }, 1000);
        } else {
            clearInterval(timerRef.current);
        }
        return () => clearInterval(timerRef.current);
    }, [isActive, minutes, seconds]);

    const handleTimerComplete = async () => {
        setIsActive(false);
        if (isSoundEnabled) {
            audioRef.current.play();
        }

        const duration = mode === 'Focus' ? 25 : 5;
        toast.success(`${mode} session completed!`);

        try {
            await API.post('/pomodoro/save', {
                duration,
                type: mode
            });
        } catch (error) {
            console.error("Failed to save session", error);
        }

        // Switch mode
        if (mode === 'Focus') {
            setMode('Break');
            setMinutes(5);
        } else {
            setMode('Focus');
            setMinutes(25);
        }
        setSeconds(0);
    };

    const toggleTimer = () => setIsActive(!isActive);

    const resetTimer = () => {
        setIsActive(false);
        setMinutes(mode === 'Focus' ? 25 : 5);
        setSeconds(0);
    };

    const formatTime = (m, s) => {
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const progress = ((mode === 'Focus' ? 25 : 5) * 60 - (minutes * 60 + seconds)) / ((mode === 'Focus' ? 25 : 5) * 60) * 100;

    return (
        <div className={`transition-all duration-700 ${isDetoxMode ? 'fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 overflow-hidden' : ''}`}>
            <motion.div
                layout
                className={`w-full max-w-2xl mx-auto space-y-8 ${isDetoxMode ? 'text-white' : ''}`}
            >
                <div className="flex items-center justify-between">
                    {!isDetoxMode && (
                        <div>
                            <h1 className="text-3xl font-bold">Focus Timer</h1>
                            <p className="text-slate-500">Master your time, master your life</p>
                        </div>
                    )}
                    <div className="flex items-center gap-3">
                        <button
                            onClick={() => setIsSoundEnabled(!isSoundEnabled)}
                            className={`p-3 rounded-xl transition-all ${isDetoxMode ? 'hover:bg-white/10' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
                        >
                            {isSoundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
                        </button>
                        <button
                            onClick={() => setIsDetoxMode(!isDetoxMode)}
                            className={`p-3 rounded-xl transition-all ${isDetoxMode ? 'hover:bg-white/10' : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800'}`}
                        >
                            {isDetoxMode ? <Minimize2 size={20} /> : <Maximize2 size={20} />}
                        </button>
                    </div>
                </div>

                <motion.div
                    layout
                    className={`relative aspect-square max-w-md mx-auto flex flex-col items-center justify-center rounded-full border-8 transition-all duration-500 ${mode === 'Focus'
                            ? 'border-primary-500 shadow-[0_0_50px_rgba(14,165,233,0.2)]'
                            : 'border-green-500 shadow-[0_0_50px_rgba(34,197,94,0.2)]'
                        } ${isDetoxMode ? 'bg-slate-900/50' : 'bg-white dark:bg-slate-900'}`}
                >
                    {/* Progress ring SVG could go here for better visuals, but let's keep it clean */}
                    <div className="text-center">
                        <motion.p
                            key={mode}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`text-sm tracking-[0.2em] font-bold uppercase mb-2 ${mode === 'Focus' ? 'text-primary-500' : 'text-green-500'}`}
                        >
                            {mode} MODE
                        </motion.p>
                        <h2 className="text-7xl font-bold timer-text tracking-tighter transition-all tabular-nums">
                            {formatTime(minutes, seconds)}
                        </h2>
                    </div>
                </motion.div>

                {isDetoxMode && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center max-w-md mx-auto"
                    >
                        <p className="text-slate-400 italic text-lg leading-relaxed">
                            "{quote}"
                        </p>
                        <p className="text-slate-500 text-sm mt-8 flex items-center justify-center gap-2">
                            <Info size={14} /> Screen time awareness is the first step to freedom.
                        </p>
                    </motion.div>
                )}

                <div className="flex items-center justify-center gap-6">
                    <button
                        onClick={resetTimer}
                        className={`p-4 rounded-2xl transition-all ${isDetoxMode ? 'hover:bg-white/10 border border-white/10' : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700'}`}
                    >
                        <RotateCcw size={24} />
                    </button>

                    <button
                        onClick={toggleTimer}
                        className={`w-20 h-20 flex items-center justify-center rounded-3xl transition-all shadow-xl active:scale-95 ${isActive
                                ? 'bg-amber-500 hover:bg-amber-600'
                                : 'bg-primary-600 hover:bg-primary-700'
                            }`}
                    >
                        {isActive ? <Pause size={32} fill="white" className="text-white" /> : <Play size={32} fill="white" className="text-white ml-1" />}
                    </button>

                    <button
                        onClick={() => {
                            setMode(mode === 'Focus' ? 'Break' : 'Focus');
                            setMinutes(mode === 'Focus' ? 5 : 25);
                            setSeconds(0);
                            setIsActive(false);
                        }}
                        className={`p-4 rounded-2xl transition-all ${isDetoxMode ? 'hover:bg-white/10 border border-white/10' : 'bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700'}`}
                    >
                        {mode === 'Focus' ? <Coffee size={24} /> : <Brain size={24} />}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Pomodoro;
