"use client";

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import Navbar from '@/components/Navbar';
import { Mail } from 'lucide-react';
import { useParams } from 'next/navigation';
import toast from 'react-hot-toast';

// Page er jonno translations object
const translations = {
    title: { en: 'Forgot Your Password?', bn: 'পাসওয়ার্ড ভুলে গেছেন?' },
    subtitle: { en: "No problem. Enter your email and we'll send you a reset link.", bn: 'কোনো সমস্যা নেই। আপনার ইমেইল দিন, আমরা একটি রিসেট লিঙ্ক পাঠিয়ে দেব।' },
    emailLabel: { en: 'Email address', bn: 'ইমেইল অ্যাড্রেস' },
    emailPlaceholder: { en: 'you@example.com', bn: 'you@example.com' },
    buttonText: { en: 'Send Reset Link', bn: 'রিসেট লিঙ্ক পাঠান' },
};

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const { forgotPassword } = useAuth();
    const params = useParams();
    const lang = params.lang || 'en';

    const handleSubmit = (e) => {
        e.preventDefault();
        forgotPassword(email, lang);
    };

    // Anubad er jonno helper function
    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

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
                        <div>
                            <label htmlFor="email-address" className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('emailLabel')}</label>
                            <div className="mt-1 relative">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="pl-10 appearance-none block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    placeholder={t('emailPlaceholder')}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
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
