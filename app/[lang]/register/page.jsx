"use client";

import { useState, useEffect } from 'react';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import Navbar from '@/components/Navbar';
import { User, Mail, Lock, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const translations = {
    title: { en: 'Create Your Account', bn: 'আপনার অ্যাকাউন্ট তৈরি করুন' },
    subtitle: { en: 'Join our school community today!', bn: 'আজই আমাদের স্কুল কমিউনিটিতে যোগ দিন!' },
    nameLabel: { en: 'Full Name', bn: 'পুরো নাম' },
    namePlaceholder: { en: 'Your full name', bn: 'আপনার পুরো নাম' },
    emailLabel: { en: 'Email address', bn: 'ইমেইল অ্যাড্রেস' },
    emailPlaceholder: { en: 'you@example.com', bn: 'you@example.com' },
    passwordLabel: { en: 'Password', bn: 'পাসওয়ার্ড' },
    passwordPlaceholder: { en: '••••••••', bn: '••••••••' },
    buttonText: { en: 'Create Account', bn: 'অ্যাকাউন্ট তৈরি করুন' },
    loadingText: { en: 'Creating...', bn: 'তৈরি হচ্ছে...' },
    loginPrompt: { en: 'Already have an account?', bn: 'ইতিমধ্যে একটি অ্যাকাউন্ট আছে?' },
    loginLink: { en: 'Sign in', bn: 'সাইন ইন করুন' },
};

export default function RegisterPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    // formLoading, error, clearError context theke newa hocche
    const { register, formLoading, error, clearError } = useAuth();
    const params = useParams();
    const lang = params.lang || 'en';

    // Page chere gele jeno error message chole jay
    useEffect(() => {
        return () => {
            if (error) {
                clearError();
            }
        };
    }, [clearError, error]);

    const handleSubmit = (e) => {
        e.preventDefault();
        // register function e lang pass kora hocche
        register(name, email, password, lang);

    };

    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    // Input e type shuru korle error chole jabe
    const handleInputChange = (setter) => (e) => {
        if (error) clearError();
        setter(e.target.value);
    }

    return (
        <div className="min-h-screen">
            <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
                <motion.div
                    className="w-full max-w-lg p-8 md:p-10 space-y-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700"
                    initial={{ opacity: 0, y: -50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{t('title')}</h1>
                        <p className="mt-2 text-slate-600 dark:text-slate-400">{t('subtitle')}</p>
                    </div>

                    {/* Error Message Dekhanor Jonno Section */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, y: -10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="bg-red-100 dark:bg-red-500/20 border border-red-400 dark:border-red-500/30 text-red-700 dark:text-red-300 px-4 py-3 rounded-lg relative flex items-center"
                                role="alert"
                            >
                                <AlertCircle className="h-5 w-5 mr-3" />
                                <span className="block sm:inline">{error}</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            <div>
                                <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('nameLabel')}</label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <User className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="name" name="name" type="text" required
                                        className="pl-10 appearance-none block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        placeholder={t('namePlaceholder')}
                                        value={name}
                                        onChange={handleInputChange(setName)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="email-address" className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('emailLabel')}</label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="email-address" name="email" type="email" autoComplete="email" required
                                        className="pl-10 appearance-none block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        placeholder={t('emailPlaceholder')}
                                        value={email}
                                        onChange={handleInputChange(setEmail)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="password" className="text-sm font-medium text-slate-700 dark:text-slate-300">{t('passwordLabel')}</label>
                                <div className="mt-1 relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400" />
                                    </div>
                                    <input
                                        id="password" name="password" type="password" autoComplete="new-password" required
                                        className="pl-10 appearance-none block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
                                        placeholder={t('passwordPlaceholder')}
                                        value={password}
                                        onChange={handleInputChange(setPassword)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <motion.button
                                type="submit"
                                disabled={formLoading} // Loading obosthay button disable thakbe
                                className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 focus:ring-offset-slate-100 dark:focus:ring-offset-slate-800 disabled:bg-indigo-400 disabled:cursor-not-allowed"
                                whileHover={{ scale: formLoading ? 1 : 1.02 }}
                                whileTap={{ scale: formLoading ? 1 : 0.98 }}
                            >
                                {formLoading ? t('loadingText') : t('buttonText')}
                            </motion.button>
                        </div>
                    </form>

                    <div className="text-center">
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                            {t('loginPrompt')}{' '}
                            <Link href={`/${lang}/login`} className="font-medium text-indigo-600 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300">
                                {t('loginLink')}
                            </Link>
                        </p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

