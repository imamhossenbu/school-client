"use client";

import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { useDashboard } from '@/context/DashboardContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, LogOut, LayoutDashboard } from 'lucide-react';
import { useState, useEffect } from 'react';
import { usePathname, useRouter, useParams } from 'next/navigation';
import Link from 'next/link';

// Shudhu Header er jonno dorkari translations
const translations = {
    dashboard: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
    logout: { en: 'Logout', bn: 'লগ আউট' },
    panelTitle: {
        admin: { en: 'Admin Panel', bn: 'অ্যাডমিন প্যানেল' },
        teacher: { en: 'Teacher Panel', bn: 'শিক্ষক প্যানেল' },
        student: { en: 'Student Panel', bn: 'ছাত্র প্যানেল' },
        guardian: { en: 'Guardian Panel', bn: 'অভিভাবক প্যানেল' },
    }
};

export default function DashboardHeader({ onMenuClick }) {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme(); // <-- Theme context use kora holo
    const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);

    const pathname = usePathname();
    const router = useRouter(); // <-- Router hook use kora holo
    const params = useParams();
    const lang = params.lang || 'en';

    useEffect(() => {
        setProfileMenuOpen(false);
    }, [pathname]);

    const t = (key) => {
        const keys = key.split('.');
        let result = translations;
        for (const k of keys) {
            result = result[k];
            if (!result) return key;
        }
        return result[lang] || result['en'];
    };

    const getDashboardLink = () => {
        if (!user) return `/${lang}`;
        return `/${lang}/${user.role}`;
    };

    // Language toggle er jonno notun function
    const handleLanguageToggle = () => {
        const newLang = lang === 'en' ? 'bn' : 'en';
        const newPathname = pathname.replace(`/${lang}`, `/${newLang}`);
        router.push(newPathname);
    };

    return (
        <header className="bg-white dark:bg-slate-800 sticky top-0 z-30 h-20 flex items-center border-b border-slate-200 dark:border-slate-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="flex items-center justify-between">
                    {/* Hamburger Menu Button (shudhu mobile e dekhabe) */}
                    <button onClick={onMenuClick} className="mr-2 p-2 rounded-md text-slate-700 dark:text-slate-300 md:hidden">
                        <Menu size={24} />
                    </button>

                    <div className="flex-1">
                        <p className="font-semibold text-slate-800 dark:text-white">
                            {t(`panelTitle.${user?.role}`)}
                        </p>
                    </div>

                    <div className="flex items-center space-x-2 sm:space-x-4">
                        {/* FIX: Theme and Language togglers jog kora hoyeche */}
                        <button onClick={toggleTheme} className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                        <button onClick={handleLanguageToggle} className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-sm transition-colors w-10 h-10 flex items-center justify-center">
                            {lang === 'en' ? 'BN' : 'EN'}
                        </button>

                        {user && (
                            <div className="relative">
                                <button onClick={() => setProfileMenuOpen(!isProfileMenuOpen)} className="flex items-center justify-center h-10 w-10 rounded-full bg-indigo-600 text-white font-bold text-lg">
                                    {user.name.charAt(0).toUpperCase()}
                                </button>
                                <AnimatePresence>
                                    {isProfileMenuOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: 10 }}
                                            className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-700 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5"
                                        >
                                            <Link href={getDashboardLink()} className="flex items-center w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-600">
                                                <LayoutDashboard size={16} className="mr-2" /> {t('dashboard')}
                                            </Link>
                                            <button onClick={() => logout(lang)} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-slate-100 dark:hover:bg-slate-600">
                                                <LogOut size={16} className="mr-2" /> {t('logout')}
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

