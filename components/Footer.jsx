"use client";

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Facebook, Twitter, Linkedin, Youtube } from 'lucide-react';

// Footer er jonno translations object
const translations = {
    description: {
        en: 'A complete solution for modern educational institutions to manage academic and administrative activities efficiently.',
        bn: 'আধুনিক শিক্ষা প্রতিষ্ঠানের একাডেমিক এবং প্রশাসনিক কার্যক্রম দক্ষতার সাথে পরিচালনা করার জন্য একটি সম্পূর্ণ সমাধান।'
    },
    quickLinks: { en: 'Quick Links', bn: 'দ্রুত লিঙ্ক' },
    home: { en: 'Home', bn: 'হোম' },
    about: { en: 'About Us', bn: 'আমাদের সম্পর্কে' },
    courses: { en: 'Courses', bn: 'কোর্সসমূহ' },
    contact: { en: 'Contact', bn: 'যোগাযোগ' },
    legal: { en: 'Legal', bn: 'আইনি' },
    privacy: { en: 'Privacy Policy', bn: 'গোপনীয়তা নীতি' },
    terms: { en: 'Terms of Service', bn: 'পরিষেবার শর্তাবলী' },
    copyright: { en: 'All Rights Reserved.', bn: 'সর্বস্বত্ব সংরক্ষিত।' },
};

export default function Footer() {
    const params = useParams();
    const lang = params.lang || 'en';
    const currentYear = new Date().getFullYear();

    // Anubad er jonno helper function
    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    return (
        <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Column 1: Logo and Description */}
                    <div className="md:col-span-1">
                        <Link href={`/${lang}`} className="text-2xl font-bold text-slate-800 dark:text-white">
                            School<span className="text-indigo-600 dark:text-indigo-400">Portal</span>
                        </Link>
                        <p className="mt-4 text-slate-600 dark:text-slate-400 text-sm">
                            {t('description')}
                        </p>
                        <div className="flex space-x-4 mt-6">
                            <a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Linkedin size={20} /></a>
                            <a href="#" className="text-slate-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"><Youtube size={20} /></a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">{t('quickLinks')}</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link href={`/${lang}`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{t('home')}</Link></li>
                            <li><Link href={`/${lang}/about`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{t('about')}</Link></li>
                            <li><Link href={`/${lang}/courses`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{t('courses')}</Link></li>
                            <li><Link href={`/${lang}/contact`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{t('contact')}</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Legal */}
                    <div>
                        <h3 className="text-sm font-semibold text-slate-900 dark:text-white tracking-wider uppercase">{t('legal')}</h3>
                        <ul className="mt-4 space-y-2">
                            <li><Link href={`/${lang}/privacy-policy`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{t('privacy')}</Link></li>
                            <li><Link href={`/${lang}/terms-of-service`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">{t('terms')}</Link></li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 text-center text-sm text-slate-500 dark:text-slate-400">
                    <p>&copy; {currentYear} SchoolPortal. {t('copyright')}</p>
                </div>
            </div>
        </footer>
    );
}
