"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { BookOpen, Edit, Trash2, Search } from 'lucide-react';
import { useParams } from 'next/navigation';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import AddSubjectModal from "@/components/dashboard/AddSubjectModal";
import EditSubjectModal from "@/components/dashboard/EditSubjectModal";

const MySwal = withReactContent(Swal);

const translations = {
    title: { en: 'Subject Management', bn: 'বিষয় ব্যবস্থাপনা' },
    subtitle: { en: 'Manage all subjects in the system.', bn: 'সিস্টেমের সকল বিষয় পরিচালনা করুন।' },
    addSubject: { en: 'Add New Subject', bn: 'নতুন বিষয় যোগ করুন' },
    filterClass: { en: 'Filter by Class', bn: 'ক্লাস অনুযায়ী ফিল্টার করুন' },
    allClasses: { en: 'All Classes', bn: 'সকল ক্লাস' },
    table: {
        name: { en: 'Subject Name', bn: 'বিষয়ের নাম' },
        code: { en: 'Code', bn: 'কোড' },
        class: { en: 'Class', bn: 'ক্লাস' },
        teacher: { en: 'Teacher', bn: 'শিক্ষক' },
        actions: { en: 'Actions', bn: 'কার্যকলাপ' },
    },
    deleteConfirmTitle: { en: 'Are you sure?', bn: 'আপনি কি নিশ্চিত?' },
    deleteSuccess: { en: 'Subject has been deleted.', bn: 'বিষয়টি মুছে ফেলা হয়েছে।' },
    deleteError: { en: 'Failed to delete subject.', bn: 'বিষয়টি মুছতে ব্যর্থ হয়েছে।' },
};

export default function SubjectsPage() {
    const [subjects, setSubjects] = useState([]);
    const [classes, setClasses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filterClassId, setFilterClassId] = useState('');
    const [selectedSubject, setSelectedSubject] = useState(null);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const params = useParams();
    const lang = params.lang || 'en';

    const t = (key) => {
        const keys = key.split('.');
        let result = translations;
        for (const k of keys) result = result[k];
        return result[lang] || result['en'];
    };

    const fetchData = async () => {
        setLoading(true);
        try {
            const [subjectsRes, classesRes] = await Promise.all([
                api.get('/api/subjects'),
                api.get('/api/classes')
            ]);
            setSubjects(subjectsRes.data.data);
            setClasses(classesRes.data.data);
        } catch (error) {
            console.error("Failed to fetch data:", error);
            MySwal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Could not fetch data.',
                customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleDelete = (subjectId) => {
        MySwal.fire({
            title: t('deleteConfirmTitle'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/api/subjects/${subjectId}`);
                    MySwal.fire({
                        icon: 'success',
                        title: 'Deleted!',
                        text: t('deleteSuccess'),
                        timer: 2000,
                        showConfirmButton: false,
                        customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
                    });
                    fetchData();
                } catch (error) {
                    MySwal.fire({
                        icon: 'error',
                        title: 'Error!',
                        text: t('deleteError'),
                        customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
                    });
                }
            }
        });
    };

    const formatClassName = (cls) => {
        return cls ? (cls.section ? `${cls.name} - Section ${cls.section}` : cls.name) : 'N/A';
    }

    const filteredSubjects = subjects.filter(subject =>
        filterClassId ? subject.class._id === filterClassId : true
    );

    return (
        <>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold">{t('title')}</h1>
                        <p className="mt-1 text-slate-600 dark:text-slate-400">{t('subtitle')}</p>
                    </div>
                    <button onClick={() => setAddModalOpen(true)} className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors w-full md:w-auto">
                        <BookOpen size={18} className="mr-2" />
                        {t('addSubject')}
                    </button>
                </div>

                <div className="mb-4">
                    <label className="text-sm font-medium pr-2 text-slate-700 dark:text-slate-300">{t('filterClass')}</label>
                    <select
                        value={filterClassId}
                        onChange={(e) => setFilterClassId(e.target.value)}
                        className="mt-1 w-full md:w-1/3 p-2 border rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border-slate-300 dark:border-slate-600"
                    >
                        <option value="">{t('allClasses')}</option>
                        {classes.map(cls => (
                            <option key={cls._id} value={cls._id}>{formatClassName(cls)}</option>
                        ))}
                    </select>
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase bg-slate-50 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                                <tr>
                                    <th className="px-6 py-3">{t('table.name')}</th>
                                    <th className="px-6 py-3">{t('table.class')}</th>
                                    <th className="px-6 py-3">{t('table.teacher')}</th>
                                    <th className="px-6 py-3 text-right">{t('table.actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan="5" className="text-center py-8">
                                        <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500 mx-auto"></div>
                                    </td></tr>
                                ) : (
                                    filteredSubjects.map(sub => (
                                        <tr key={sub._id} className="border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{sub.name}</td>
                                            <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{formatClassName(sub.class)}</td>
                                            <td className="px-6 py-4 text-slate-500 dark:text-slate-400">{sub.teacher?.name || 'Not Assigned'}</td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button onClick={() => setSelectedSubject(sub)} className="p-2 text-slate-500 hover:text-blue-600 rounded-full hover:bg-blue-100 dark:hover:bg-blue-500/20 dark:hover:text-blue-400"><Edit size={16} /></button>
                                                <button onClick={() => handleDelete(sub._id)} className="p-2 text-slate-500 hover:text-red-600 rounded-full hover:bg-red-100 dark:hover:bg-red-500/20 dark:hover:text-red-400"><Trash2 size={16} /></button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </motion.div>

            <AddSubjectModal isOpen={isAddModalOpen} onClose={() => setAddModalOpen(false)} onSubjectAdded={fetchData} />
            <EditSubjectModal subject={selectedSubject} onClose={() => setSelectedSubject(null)} onSubjectUpdated={fetchData} />
        </>
    );
}

