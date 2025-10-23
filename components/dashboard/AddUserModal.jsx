"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, User, Shield, Mail, Lock } from 'lucide-react';
import api from '@/lib/api';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const MySwal = withReactContent(Swal);

export default function AddUserModal({ isOpen, onClose, onUserAdded }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('student');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await api.post(`/api/users`, { name, email, password, role });
            onUserAdded(); // Refresh user list
            onClose(); // Close modal
            MySwal.fire({
                icon: 'success',
                title: 'User Created!',
                text: `New user ${name} has been created successfully.`,
                timer: 2000,
                showConfirmButton: false,
                customClass: {
                    popup: 'dark:bg-slate-800 dark:text-white',
                }
            });
        } catch (error) {
            console.error("Failed to create user:", error);
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: error.response?.data?.message || 'Failed to create user. Please try again.',
                customClass: {
                    popup: 'dark:bg-slate-800 dark:text-white',
                }
            });
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4"
            >
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose}></div>
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.9, opacity: 0 }}
                    className="relative bg-white dark:bg-slate-800 rounded-xl shadow-lg w-full max-w-md"
                >
                    <div className="p-6">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Add New User</h2>
                            <button onClick={onClose} className="p-2 rounded-full text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Name, Email, Password, Role fields */}
                            <div>
                                <label className="text-sm font-medium">Full Name</label>
                                <div className="mt-1 relative">
                                    <User className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="pl-10 w-full px-3 py-2 border rounded-lg" required />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Email</label>
                                <div className="mt-1 relative">
                                    <Mail className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="pl-10 w-full px-3 py-2 border rounded-lg" required />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Password</label>
                                <div className="mt-1 relative">
                                    <Lock className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="pl-10 w-full px-3 py-2 border rounded-lg" required />
                                </div>
                            </div>
                            <div>
                                <label className="text-sm font-medium">Role</label>
                                <div className="mt-1 relative">
                                    <Shield className="h-5 w-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <select value={role} onChange={(e) => setRole(e.target.value)} className="pl-10 bg-black appearance-none block w-full px-3 py-2 border rounded-lg" required>
                                        <option value="student">Student</option>
                                        <option value="teacher">Teacher</option>
                                        <option value="guardian">Guardian</option>
                                        <option value="admin">Admin</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex justify-end space-x-2 pt-4">
                                <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium rounded-lg">Cancel</button>
                                <button type="submit" disabled={loading} className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400">
                                    {loading ? 'Creating...' : 'Create User'}
                                </button>
                            </div>
                        </form>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
