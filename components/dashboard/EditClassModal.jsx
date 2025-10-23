"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Book, Hash } from 'lucide-react';
import api from '@/lib/api';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useParams } from 'next/navigation';

const MySwal = withReactContent(Swal);

const translations = {
    title: { en: 'Edit Class', bn: 'ক্লাস সম্পাদনা করুন' },
    labels: {
        name: { en: 'Class Name', bn: 'ক্লাসের নাম' },
        grade: { en: 'Grade / Level', bn: 'শ্রেণী / স্তর' },
        section: { en: 'Section (Optional)', bn: 'শাখা (ঐচ্ছিক)' },
    },
    buttons: {
        cancel: { en: 'Cancel', bn: 'বাতিল' },
        save: { en: 'Save Changes', bn: 'পরিবর্তন সংরক্ষণ করুন' },
        saving: { en: 'Saving...', bn: 'সংরক্ষণ করা হচ্ছে...' },
    },
    success: { en: 'Class updated successfully!', bn: 'ক্লাস সফলভাবে আপডেট হয়েছে!' },
    error: { en: 'Failed to update class.', bn: 'ক্লাস আপডেট করতে ব্যর্থ হয়েছে।' },
};

export default function EditClassModal({ classData, onClose, onClassUpdated }) {
    const [name, setName] = useState('');
    const [grade, setGrade] = useState('');
    const [section, setSection] = useState('');
    const [loading, setLoading] = useState(false);
    const params = useParams();
    const lang = params.lang || 'en';

    const t = (key) => {
        const keys = key.split('.');
        let result = translations;
        for (const k of keys) result = result[k];
        return result[lang] || result['en'];
    };

    useEffect(() => {
        if (classData) {
            setName(classData.name);
            setGrade(classData.grade);
            setSection(classData.section || '');
        }
    }, [classData]);

    if (!classData) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.put(`/api/classes/${classData._id}`, { name, grade: Number(grade), section });
            onClassUpdated();
            onClose();
            MySwal.fire({ icon: 'success', title: t('success'), timer: 2000, showConfirmButton: false });
        } catch (error) {
            MySwal.fire({ icon: 'error', title: 'Oops...', text: error.response?.data?.message || t('error') });
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative bg-white dark:bg-slate-800 rounded-xl shadow-lg w-full max-w-md">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">{t('title')}</h2>
                            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="text-sm font-medium">{t('labels.name')}</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full p-2 border rounded-lg" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">{t('labels.grade')}</label>
                                <input type="number" value={grade} onChange={(e) => setGrade(e.target.value)} className="mt-1 w-full p-2 border rounded-lg" required />
                            </div>
                            <div>
                                <label className="text-sm font-medium">{t('labels.section')}</label>
                                <input type="text" value={section} onChange={(e) => setSection(e.target.value)} className="mt-1 w-full p-2 border rounded-lg" />
                            </div>
                            <div className="flex justify-end space-x-2 pt-4">
                                <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg">{t('buttons.cancel')}</button>
                                <button type="submit" disabled={loading} className="px-4 py-2 text-sm text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400">
                                    {loading ? t('buttons.saving') : t('buttons.save')}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}

