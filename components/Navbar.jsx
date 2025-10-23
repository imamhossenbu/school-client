"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter, useParams } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sun, Moon, Menu, X, LogOut, LayoutDashboard, UserPlus,
    Home, Info, BookOpen, Mail
} from 'lucide-react';

// ... (translations and navItems objects remain the same)
const translations = {
    nav: {
        home: { en: 'Home', bn: 'হোম' },
        about: { en: 'About Us', bn: 'আমাদের সম্পর্কে' },
        courses: { en: 'Courses', bn: 'কোর্সসমূহ' },
        contact: { en: 'Contact', bn: 'যোগাযোগ' },
    },
    auth: {
        register: { en: 'Register', bn: 'নিবন্ধন' },
        dashboard: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
        logout: { en: 'Logout', bn: 'লগ আউট' },
    },
    menu: { en: 'Menu', bn: 'মেনু' },
    logo: {
        part1: { en: 'School', bn: 'স্কুল' },
        part2: { en: 'Portal', bn: 'পোর্টাল' },
    }
};

const navItems = [
    { key: 'home', href: '/', icon: Home },
    { key: 'about', href: '/about', icon: Info },
    { key: 'courses', href: '/courses', icon: BookOpen },
    { key: 'contact', href: '/contact', icon: Mail },
];


export default function Navbar() {
    const { user, logout } = useAuth();
    const { theme, toggleTheme } = useTheme();

    const router = useRouter();
    const pathname = usePathname();
    const params = useParams();
    const lang = params.lang || 'en';

    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isProfileMenuOpen, setProfileMenuOpen] = useState(false);

    useEffect(() => {
        setMobileMenuOpen(false);
        setProfileMenuOpen(false);
    }, [pathname]);

    const handleLanguageToggle = () => {
        const newLang = lang === 'en' ? 'bn' : 'en';
        const newPathname = pathname.replace(`/${lang}`, `/${newLang}`);
        router.push(newPathname);
    };

    const t = (key) => {
        const keys = key.split('.');
        let result = translations;
        for (const k of keys) {
            result = result[k];
            if (!result) return key;
        }
        return result[lang] || result['en'];
    };

    // User role onujai shothik dashboard link toiri korar jonno function
    const getDashboardLink = () => {
        if (!user) return `/${lang}`;
        switch (user.role) {
            case 'admin':
                return `/${lang}/admin`;
            case 'teacher':
                return `/${lang}/teacher`;
            case 'student':
                return `/${lang}/student`;
            case 'guardian':
                return `/${lang}/guardian`;
            default:
                return `/${lang}`;
        }
    };

    const NavLink = ({ item }) => {
        const fullPath = `/${lang}${item.href === '/' ? '' : item.href}`;
        const isActive = pathname === fullPath;

        return (
            <Link
                href={fullPath}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
            >
                <item.icon size={18} />
                <span>{t(`nav.${item.key}`)}</span>
            </Link>
        );
    };

    return (
        <>
            <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-50 shadow-sm dark:shadow-black/20">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <Link href={`/${lang}`} className="text-2xl font-bold text-slate-800 dark:text-white">
                            {t('logo.part1')}<span className="text-indigo-600 dark:text-indigo-400">{t('logo.part2')}</span>
                        </Link>

                        <div className="hidden md:flex items-center space-x-2">
                            {navItems.map((item) => <NavLink key={item.key} item={item} />)}
                        </div>

                        <div className="flex items-center space-x-2 sm:space-x-4">
                            <button onClick={toggleTheme} className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors">
                                {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                            </button>

                            <button onClick={handleLanguageToggle} className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold text-sm transition-colors w-10 h-10 flex items-center justify-center">
                                {lang === 'en' ? 'BN' : 'EN'}
                            </button>

                            <div className="hidden md:flex items-center">
                                {user ? (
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
                                                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-800 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5"
                                                >
                                                    {/* FIX: Ekhane dynamic link bebohar kora hocche */}
                                                    <Link href={getDashboardLink()} className="flex items-center w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700">
                                                        <LayoutDashboard size={16} className="mr-2" /> {t('auth.dashboard')}
                                                    </Link>
                                                    <button onClick={() => logout(lang)} className="flex items-center w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-slate-100 dark:hover:bg-slate-700">
                                                        <LogOut size={16} className="mr-2" /> {t('auth.logout')}
                                                    </button>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                ) : (
                                    <Link href={`/${lang}/register`} className="flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
                                        <UserPlus size={16} className="mr-2" /> {t('auth.register')}
                                    </Link>
                                )}
                            </div>

                            <div className="md:hidden">
                                <button onClick={() => setMobileMenuOpen(true)} className="p-2 rounded-md text-slate-700 dark:text-slate-300">
                                    <Menu size={24} />
                                </button>
                            </div>
                        </div>
                    </div>
                </nav>


            </header>
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 md:hidden"
                    >
                        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
                        <motion.div
                            initial={{ x: "100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "100%" }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white dark:bg-slate-900 p-6 border-l border-slate-200 dark:border-slate-700"
                        >
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-bold text-slate-800 dark:text-white">{t('menu')}</h2>
                                <button onClick={() => setMobileMenuOpen(false)} className="p-2 rounded-md text-slate-700 dark:text-slate-300">
                                    <X size={24} />
                                </button>
                            </div>
                            <div className="mt-8 flex flex-col space-y-2">
                                {navItems.map((item) => <NavLink key={item.key} item={item} />)}
                                <hr className="border-slate-200 dark:border-slate-700 my-4" />
                                {user ? (
                                    <>
                                        {/* FIX: Ekhane dynamic link bebohar kora hocche */}
                                        <Link href={getDashboardLink()} className="flex items-center px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md font-medium">
                                            <LayoutDashboard size={18} className="mr-3" /> {t('auth.dashboard')}
                                        </Link>
                                        <button onClick={() => logout(lang)} className="flex items-center px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-500/10 rounded-md w-full font-medium">
                                            <LogOut size={18} className="mr-3" /> {t('auth.logout')}
                                        </button>
                                    </>
                                ) : (
                                    <Link href={`/${lang}/register`} className="flex items-center px-3 py-2 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md font-medium">
                                        <UserPlus size={18} className="mr-3" /> {t('auth.register')}
                                    </Link>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}

