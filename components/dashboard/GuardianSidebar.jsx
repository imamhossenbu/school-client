"use client";

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import { LayoutDashboard, UserCircle, Calendar, BookCheck, DollarSign, MessageSquare } from 'lucide-react';

// Guardian sidebar er jonno translations object
const translations = {
    dashboard: { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
    children: { en: 'My Children', bn: 'আমার সন্তান' },
    attendance: { en: 'Attendance', bn: 'উপস্থিতি' },
    results: { en: 'Results', bn: 'ফলাফল' },
    fees: { en: 'Fees', bn: 'ফি' },
    messages: { en: 'Messages', bn: 'বার্তা' },
};

export default function GuardianSidebar() {
    const params = useParams();
    const pathname = usePathname();
    const lang = params.lang || 'en';

    // Anubad er jonno helper function
    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    const guardianNavItems = [
        { key: 'dashboard', href: `/${lang}/guardian`, icon: LayoutDashboard },
        { key: 'children', href: `/${lang}/guardian/children`, icon: UserCircle },
        { key: 'attendance', href: `/${lang}/guardian/attendance`, icon: Calendar },
        { key: 'results', href: `/${lang}/guardian/results`, icon: BookCheck },
        { key: 'fees', href: `/${lang}/guardian/fees`, icon: DollarSign },
        { key: 'messages', href: `/${lang}/guardian/messages`, icon: MessageSquare },
    ];

    const NavLink = ({ item }) => {
        // Sub-route gulo o jeno active dekhay (e.g., /guardian/children/imam)
        const isActive = pathname.startsWith(item.href);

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
                {guardianNavItems.map(item => <NavLink key={item.key} item={item} />)}
            </nav>
        </aside>
    );
}
