"use client";

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { LayoutDashboard, Calendar, BookCheck, DollarSign, Book } from 'lucide-react';

const translations = {
    dashboard: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
    routine: { en: 'My Routine', bn: 'আমার রুটিন' },
    subjects: { en: 'My Subjects', bn: 'আমার বিষয়' },
    results: { en: 'My Results', bn: 'আমার ফলাফল' },
    fees: { en: 'My Fees', bn: 'আমার ফি' },
};

export default function StudentSidebar() {
    const params = useParams();
    const pathname = usePathname();
    const lang = params.lang || 'en';

    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    const studentNavItems = [
        { key: 'dashboard', href: `/${lang}/student`, icon: LayoutDashboard },
        { key: 'routine', href: `/${lang}/student/routine`, icon: Calendar },
        { key: 'subjects', href: `/${lang}/student/subjects`, icon: Book },
        { key: 'results', href: `/${lang}/student/results`, icon: BookCheck },
        { key: 'fees', href: `/${lang}/student/fees`, icon: DollarSign },
    ];

    const NavLink = ({ item }) => {
        const isActive = pathname === item.href;

        return (
            <Link
                href={item.href}
                className={`flex items-center px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 ${isActive
                    ? 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300'
                    : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
            >
                <item.icon size={18} className="mr-3 flex-shrink-0" />
                <span>{t(item.key)}</span>
            </Link>
        );
    };

    return (
        <aside className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 hidden md:block">
            <nav className="space-y-2">
                {studentNavItems.map(item => <NavLink key={item.key} item={item} />)}
            </nav>
        </aside>
    );
}

