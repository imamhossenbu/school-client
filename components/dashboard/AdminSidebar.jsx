"use client";

import Link from 'next/link';
import { usePathname, useParams } from 'next/navigation';
import {
    LayoutDashboard, Users, UserCheck, Book, GraduationCap,
    Shield, Calendar, DollarSign, Settings, BarChart3, BookOpen
} from 'lucide-react';

const translations = {
    overview: { en: 'Overview', bn: 'ওভারভিউ' },
    users: { en: 'Users', bn: 'ব্যবহারকারী' },
    classes: { en: 'Classes', bn: 'ক্লাসসমূহ' },
    subjects: { en: 'Subjects', bn: 'বিষয়সমূহ' },
    students: { en: 'Students', bn: 'ছাত্রছাত্রী' },
    teachers: { en: 'Teachers', bn: 'শিক্ষক' },
    fees: { en: 'Fees', bn: 'ফি' },
    salary: { en: 'Salary', bn: 'বেতন' },
    notices: { en: 'Notices', bn: 'নোটিশ' },
    events: { en: 'Events', bn: 'ইভেন্ট' },
    reports: { en: 'Reports', bn: 'রিপোর্ট' },
    settings: { en: 'Settings', bn: 'সেটিংস' },
};

export default function AdminSidebar() {
    const params = useParams();
    const pathname = usePathname();
    const lang = params.lang || 'en';

    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    const adminNavItems = [
        { key: 'overview', href: `/admin`, icon: LayoutDashboard },
        { key: 'users', href: `/admin/users`, icon: Users },
        { key: 'classes', href: `/admin/classes`, icon: Book },
        { key: 'subjects', href: `/admin/subjects`, icon: BookOpen },
        { key: 'students', href: `/admin/students`, icon: GraduationCap },
        { key: 'teachers', href: `/admin/teachers`, icon: UserCheck },
        { key: 'fees', href: `/admin/fees`, icon: DollarSign },
        { key: 'salary', href: `/admin/salary`, icon: DollarSign },
        { key: 'notices', href: `/admin/notices`, icon: Shield },
        { key: 'events', href: `/admin/events`, icon: Calendar },
        { key: 'reports', href: `/admin/reports`, icon: BarChart3 },
        { key: 'settings', href: `/admin/settings`, icon: Settings },
    ];

    const NavLink = ({ item }) => {
        const fullPath = `/${lang}${item.href}`;
        // startsWith check korle sub-route o active thakbe
        const isActive = pathname.startsWith(fullPath);

        return (
            <Link
                href={fullPath}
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
        <aside className="w-64 h-full flex-shrink-0 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 p-4 flex flex-col">
            <nav className="flex-1 space-y-2">
                {adminNavItems.map(item => <NavLink key={item.key} item={item} />)}
            </nav>
        </aside>
    );
}

