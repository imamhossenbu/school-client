"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { Lock } from 'lucide-react';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

// Page er jonno translations object
const translations = {
    title: { en: 'Reset Your Password', bn: 'আপনার পাসওয়ার্ড রিসেট করুন' },
    subtitle: { en: 'Enter a new password for your account.', bn: 'আপনার অ্যাকাউন্টের জন্য একটি নতুন পাসওয়ার্ড দিন।' },
    passwordLabel: { en: 'New Password', bn: 'নতুন পাসওয়ার্ড' },
    confirmPasswordLabel: { en: 'Confirm New Password', bn: 'নতুন পাসওয়ার্ড নিশ্চিত করুন' },
    passwordPlaceholder: { en: '••••••••', bn: '••••••••' },
    buttonText: { en: 'Reset Password', bn: 'পাসওয়ার্ড রিসেট করুন' },
    passwordMismatch: { en: 'Passwords do not match!', bn: 'পাসওয়ার্ড দুটি মিলছে না!' },
};

export default function ResetPasswordPage() {
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const { resetPassword } = useAuth();
    const params = useParams();
    const { token, lang } = params;

    // Anubad er jonno helper function
    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            toast.error(t('passwordMismatch'));
            return;
        }
        resetPassword(token, password, lang);
    };

    return (
        <div className="min-h-screen">
            <div className="flex items-center justify-center py-12 px-4">
                <motion.div
                    className="w-full max-w-lg p-8 md:p-10 space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{t('title')}</h1>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">{t('subtitle')}</p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('passwordLabel')}</label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        className="pl-10 appearance-none block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder={t('passwordPlaceholder')}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="confirm-password" className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('confirmPasswordLabel')}</label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="confirm-password"
                                        name="confirm-password"
                                        type="password"
                                        required
                                        className="pl-10 appearance-none block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder={t('passwordPlaceholder')}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <motion.button
                                type="submit"
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                            >
                                {t('buttonText')}
                            </motion.button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </div>
    );
}
