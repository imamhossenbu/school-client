"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, UserCheck, Tag } from 'lucide-react';
import api from '@/lib/api';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import { useParams } from 'next/navigation';

const MySwal = withReactContent(Swal);

export default function AddSubjectModal({ isOpen, onClose, onSubjectAdded }) {
    const [name, setName] = useState('');
    const [subjectCode, setSubjectCode] = useState('');
    const [classId, setClassId] = useState('');
    const [teacherId, setTeacherId] = useState('');
    const [classes, setClasses] = useState([]);
    const [teachers, setTeachers] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            // Fetch classes and teachers when modal opens
            const fetchData = async () => {
                try {
                    const [classesRes, teachersRes] = await Promise.all([
                        api.get('/api/classes'),
                        api.get('/api/teachers')
                    ]);
                    setClasses(classesRes.data.data);
                    setTeachers(teachersRes.data.data);
                } catch (error) {
                    console.error("Failed to fetch data for modal", error);
                }
            };
            fetchData();
        }
    }, [isOpen]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post('/api/subjects', { name, classId, teacherId });
            onSubjectAdded();
            onClose();
            MySwal.fire({ icon: 'success', title: 'Subject Created!', timer: 2000, showConfirmButton: false });
        } catch (error) {
            MySwal.fire({ icon: 'error', title: 'Oops...', text: 'Failed to create subject.' });
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="relative bg-white dark:bg-slate-800 rounded-xl shadow-lg w-full max-w-md">
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Add New Subject</h2>
                            <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700"><X size={20} /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label>Subject Name</label>
                                <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full p-2 border rounded-lg" required />
                            </div>
                            <div>
                                <label>Class</label>
                                <select value={classId} onChange={(e) => setClassId(e.target.value)} className="mt-1 w-full p-2 bg-black border rounded-lg" required>
                                    <option value="">Select a class</option>
                                    {classes.map(cls => (
                                        <option key={cls._id} value={cls._id}>{cls.name}{cls.section ? ` - ${cls.section}` : ''}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label>Teacher (Optional)</label>
                                <select value={teacherId} onChange={(e) => setTeacherId(e.target.value)} className="mt-1 w-full p-2 border bg-black rounded-lg">
                                    <option value="">Select a teacher</option>
                                    {teachers.map(teacher => (
                                        <option key={teacher._id} value={teacher._id}>{teacher.name}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex justify-end space-x-2 pt-4">
                                <button type="button" onClick={onClose} className="px-4 py-2 text-sm rounded-lg">Cancel</button>
                                <button type="submit" disabled={loading} className="px-4 py-2 text-sm text-white bg-indigo-600 rounded-lg">
                                    {loading ? 'Creating...' : 'Create Subject'}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
