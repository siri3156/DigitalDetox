import React from 'react';
import { Moon, Sun, Menu, User } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ onMenuClick }) => {
    const { darkMode, toggleDarkMode } = useTheme();
    const { user } = useAuth();

    return (
        <nav className="sticky top-0 z-30 flex items-center justify-between px-6 py-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
            <button
                className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
                onClick={onMenuClick}
            >
                <Menu size={24} />
            </button>

            <div className="flex-1 lg:flex-none">
                <h2 className="text-lg font-semibold lg:hidden">Digital Detox</h2>
            </div>

            <div className="flex items-center gap-4">
                <button
                    onClick={toggleDarkMode}
                    className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                >
                    {darkMode ? <Sun size={22} /> : <Moon size={22} />}
                </button>

                <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
                    <div className="hidden md:block text-right">
                        <p className="text-sm font-medium">{user?.username || 'User'}</p>
                        <p className="text-xs text-slate-500">{user?.email}</p>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary-100 dark:bg-primary-900/30 flex items-center justify-center text-primary-600">
                        <User size={20} />
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
