"use client";

import { useAuth } from "@/context/AuthContext";
import { motion } from "framer-motion";
import { Users, UserCheck, Book, DollarSign } from 'lucide-react';
import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useParams } from "next/navigation";

// Dashboard page er jonno translations object
const translations = {
    welcome: { en: 'Welcome back', bn: 'স্বাগতম' },
    subtitle: { en: "Here's a summary of your school's activities.", bn: 'এখানে আপনার স্কুলের কার্যক্রমের একটি সারসংক্ষেপ দেওয়া হলো।' },
    totalStudents: { en: 'Total Students', bn: 'মোট ছাত্রছাত্রী' },
    totalTeachers: { en: 'Total Teachers', bn: 'মোট শিক্ষক' },
    totalClasses: { en: 'Total Classes', bn: 'মোট ক্লাস' },
    monthlyRevenue: { en: 'Revenue (This Month)', bn: 'মাসিক আয়' },
};

const StatCard = ({ title, value, icon: Icon, color }) => (
    <motion.div
        className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 flex items-center space-x-4"
        whileHover={{ y: -5 }}
        transition={{ type: "spring", stiffness: 300 }}
    >
        <div className={`p-3 rounded-full ${color}`}>
            <Icon className="text-white" size={24} />
        </div>
        <div>
            <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{value}</p>
        </div>
    </motion.div>
);


export default function AdminDashboardPage() {
    const { user } = useAuth();
    const params = useParams();
    const lang = params.lang || 'en';

    const [stats, setStats] = useState({ students: 0, teachers: 0, classes: 0, revenue: 0 });
    const [loadingStats, setLoadingStats] = useState(true);

    // Anubad er jonno helper function
    const t = (key) => translations[key]?.[lang] || translations[key]?.['en'];

    useEffect(() => {
        const fetchStats = async () => {
            setLoadingStats(true);
            try {
                // Ekhane API call kore real data ana hocche
                const usersPromise = api.get('/api/users');
                const classesPromise = api.get('/api/classes');

                const today = new Date();
                // "long" format mas er purno naam dibe (e.g., "September")
                const month = today.toLocaleString('default', { month: 'long' });
                const year = today.getFullYear().toString();
                const revenuePromise = api.get(`/api/feepayments/report/monthly?month=${month}&year=${year}`);

                // Shob API call eksathe pathano hocche
                const [usersRes, classesRes, revenueRes] = await Promise.all([usersPromise, classesPromise, revenuePromise]);

                const students = usersRes.data.data.filter(u => u.role === 'student').length;
                const teachers = usersRes.data.data.filter(u => u.role === 'teacher').length;

                setStats({
                    students,
                    teachers,
                    classes: classesRes.data.count,
                    revenue: revenueRes.data.totalCollection || 0,
                });

            } catch (error) {
                console.error("Failed to fetch stats:", error);
                setStats({ students: 'N/A', teachers: 'N/A', classes: 'N/A', revenue: 'N/A' });
            } finally {
                setLoadingStats(false);
            }
        };

        if (user) {
            fetchStats();
        }
    }, [user]);

    // Currency format korar jonno
    const formatCurrency = (amount) => {
        if (typeof amount !== 'number') return amount;
        // BDT currency format dekhano hocche
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT' }).format(amount);
    }

    return (
        <div>
            <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
                    {t('welcome')}, {user?.name}!
                </h1>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                    {t('subtitle')}
                </p>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
                <StatCard title={t('totalStudents')} value={loadingStats ? '...' : stats.students} icon={Users} color="bg-blue-500" />
                <StatCard title={t('totalTeachers')} value={loadingStats ? '...' : stats.teachers} icon={UserCheck} color="bg-green-500" />
                <StatCard title={t('totalClasses')} value={loadingStats ? '...' : stats.classes} icon={Book} color="bg-purple-500" />
                <StatCard title={t('monthlyRevenue')} value={loadingStats ? '...' : formatCurrency(stats.revenue)} icon={DollarSign} color="bg-amber-500" />
            </div>
        </div>
    );
}

