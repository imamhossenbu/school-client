"use client";

import { useState, useEffect } from "react"; // 1. useEffect এখানে import করা হয়েছে
import api from "@/lib/api";
import { motion } from "framer-motion";
import { Book, Edit, Trash2, UserPlus, Search } from 'lucide-react';
import { useParams } from 'next/navigation';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import AddClassModal from "../../../../../components/dashboard/AddClassModal";
import EditClassModal from "../../../../../components/dashboard/EditClassModal";

const MySwal = withReactContent(Swal);

const translations = {
    addClass: { en: 'Add New Class', bn: 'নতুন ক্লাস যোগ করুন' },
    searchPlaceholder: { en: 'Search by class name...', bn: 'ক্লাসের নাম দিয়ে খুঁজুন...' },
    table: {
        name: { en: 'Class Name', bn: 'ক্লাসের নাম' },
        grade: { en: 'Grade', bn: 'শ্রেণী' },
        students: { en: 'Students', bn: 'ছাত্রছাত্রী' },
        actions: { en: 'Actions', bn: 'কার্যকলাপ' },
    },
    deleteConfirmTitle: { en: 'Are you sure?', bn: 'আপনি কি নিশ্চিত?' },
    deleteConfirmText: { en: "You won't be able to revert this!", bn: 'আপনি এটি পুনরুদ্ধার করতে পারবেন না!' },
    confirmButton: { en: 'Yes, delete it!', bn: 'হ্যাঁ, মুছে ফেলুন!' },
};

export default function ClassClientPage({ initialClasses = [] }) {
    const [classes, setClasses] = useState(initialClasses);
    const [loading, setLoading] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClass, setSelectedClass] = useState(null);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const params = useParams();
    const lang = params.lang || 'en';

    // 2. এই useEffect hook যোগ করা হয়েছে
    // এটি কম্পোনেন্ট প্রথমবার লোড হওয়ার সাথে সাথে ডেটা নিয়ে আসবে।
    useEffect(() => {
        fetchClasses();
    }, []); // খালি array [] মানে এটি শুধু একবারই রান করবে।

    const t = (key) => {
        const keys = key.split('.');
        let result = translations;
        for (const k of keys) result = result[k];
        return result[lang] || result['en'];
    };

    const fetchClasses = async () => {
        setLoading(true);
        try {
            const res = await api.get('/api/classes');
            setClasses(res.data.data);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Could not refresh classes.',
                customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
            });
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = (classId) => {
        MySwal.fire({
            title: t('deleteConfirmTitle'),
            text: t('deleteConfirmText'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/api/classes/${classId}`);
                    MySwal.fire({
                        icon: 'success',
                        title: 'Deleted!',
                        text: 'Class has been deleted.',
                        timer: 2000,
                        showConfirmButton: false,
                        customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
                    });
                    fetchClasses();
                } catch (error) {
                    MySwal.fire({
                        icon: 'error',
                        title: 'Error!',
                        text: 'Failed to delete class.',
                        customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
                    });
                }
            }
        });
    };

    const formatClassName = (cls) => {
        return cls.section ? `${cls.name} - Section ${cls.section}` : cls.name;
    }

    const filteredClasses = classes.filter(cls =>
        formatClassName(cls).toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <div className="flex justify-end mb-6">
                <button onClick={() => setAddModalOpen(true)} className="flex items-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors">
                    <UserPlus size={18} className="mr-2" />
                    {t('addClass')}
                </button>
            </div>
            <div className="mb-4 relative">
                <Search className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                    type="text"
                    placeholder={t('searchPlaceholder')}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 w-full p-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600"
                />
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                            <tr>
                                <th className="px-6 py-3">{t('table.name')}</th>
                                <th className="px-6 py-3">{t('table.grade')}</th>
                                <th className="px-6 py-3">{t('table.students')}</th>
                                <th className="px-6 py-3 text-right">{t('table.actions')}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(loading && classes.length === 0) ? (
                                <tr><td colSpan="4" className="text-center py-8">Loading...</td></tr>
                            ) : (
                                filteredClasses.map(cls => (
                                    <tr key={cls._id} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{formatClassName(cls)}</td>
                                        <td className="px-6 py-4">{cls.grade}</td>
                                        <td className="px-6 py-4">{cls.students.length}</td>
                                        <td className="px-6 py-4 text-right space-x-2">
                                            <button onClick={() => setSelectedClass(cls)} className="p-2 text-slate-500 hover:text-blue-600 rounded-full hover:bg-blue-100 dark:hover:bg-blue-500/20 dark:hover:text-blue-400"><Edit size={16} /></button>
                                            <button onClick={() => handleDelete(cls._id)} className="p-2 text-slate-500 hover:text-red-600 rounded-full hover:bg-red-100 dark:hover:bg-red-500/20 dark:hover:text-red-400"><Trash2 size={16} /></button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
            <AddClassModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} onClassAdded={fetchClasses} />
            <EditClassModal classData={selectedClass} onClose={() => setSelectedClass(null)} onClassUpdated={fetchClasses} />
        </>
    );
}