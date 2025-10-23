"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { motion } from "framer-motion";
import { UserPlus, Edit, Trash2, Shield, Search } from 'lucide-react';
import { useParams } from 'next/navigation';
import Link from "next/link";
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import EditUserModal from "@/components/dashboard/EditUserModal";
import AddUserModal from "@/components/dashboard/AddUserModal";

const MySwal = withReactContent(Swal);

const translations = {
    title: { en: 'User Management', bn: 'ব্যবহারকারী ব্যবস্থাপনা' },
    subtitle: { en: 'Manage all users in the system.', bn: 'সিস্টেমের সকল ব্যবহারকারী পরিচালনা করুন।' },
    addUser: { en: 'Add New User', bn: 'নতুন ব্যবহারকারী যোগ করুন' },
    searchPlaceholder: { en: 'Search by name or email...', bn: 'নাম বা ইমেইল দিয়ে খুঁজুন...' },
    table: {
        name: { en: 'Name', bn: 'নাম' },
        email: { en: 'Email', bn: 'ইমেইল' },
        role: { en: 'Role', bn: 'ভূমিকা' },
        actions: { en: 'Actions', bn: 'কার্যকলাপ' },
    },
    deleteConfirmTitle: { en: 'Are you sure?', bn: 'আপনি কি নিশ্চিত?' },
    deleteConfirmText: { en: "You won't be able to revert this!", bn: 'আপনি এটি পুনরুদ্ধার করতে পারবেন না!' },
    confirmButton: { en: 'Yes, delete it!', bn: 'হ্যাঁ, মুছে ফেলুন!' },
    cancelButton: { en: 'Cancel', bn: 'বাতিল' },
    deletedTitle: { en: 'Deleted!', bn: 'মুছে ফেলা হয়েছে!' },
    deleteSuccess: { en: 'User has been deleted.', bn: 'ব্যবহারকারীকে মুছে ফেলা হয়েছে।' },
    deleteError: { en: 'Failed to delete user.', bn: 'ব্যবহারকারী মুছতে ব্যর্থ হয়েছে।' },
};

export default function UsersPage() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState(null);
    const [isAddModalOpen, setAddModalOpen] = useState(false);
    const params = useParams();
    const lang = params.lang || 'en';

    const t = (key) => {
        const keys = key.split('.');
        let result = translations;
        for (const k of keys) {
            result = result[k];
            if (!result) return key;
        }
        return result[lang] || result['en'];
    };

    const fetchUsers = async () => {
        setLoading(true);
        try {
            const res = await api.get('/api/users');
            setUsers(res.data.data);
        } catch (error) {
            console.error("Failed to fetch users:", error);
            MySwal.fire({
                icon: 'error',
                title: 'Error!',
                text: 'Could not fetch users.',
                customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
            });
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = (userId) => {
        MySwal.fire({
            title: t('deleteConfirmTitle'),
            text: t('deleteConfirmText'),
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            cancelButtonColor: '#3085d6',
            confirmButtonText: t('confirmButton'),
            cancelButtonText: t('cancelButton'),
            customClass: {
                popup: 'dark:bg-slate-800 dark:text-white',
                confirmButton: 'bg-red-600 text-white',
            }
        }).then(async (result) => {
            if (result.isConfirmed) {
                try {
                    await api.delete(`/api/users/${userId}`);
                    MySwal.fire({
                        title: t('deletedTitle'),
                        text: t('deleteSuccess'),
                        icon: 'success',
                        timer: 2000,
                        showConfirmButton: false,
                        customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
                    });
                    fetchUsers();
                } catch (error) {
                    console.error("Failed to delete user:", error);
                    MySwal.fire({
                        title: 'Error!',
                        text: t('deleteError'),
                        icon: 'error',
                        customClass: { popup: 'dark:bg-slate-800 dark:text-white' }
                    });
                }
            }
        });
    };

    const handleEdit = (user) => {
        setSelectedUser(user);
    };

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                {/* FIX: Ei div ti responsive kora hoyeche */}
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-6">
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">{t('title')}</h1>
                        <p className="mt-1 text-slate-600 dark:text-slate-400">{t('subtitle')}</p>
                    </div>
                    <button onClick={() => setAddModalOpen(true)} className="flex items-center justify-center px-4 py-2 bg-indigo-600 text-white rounded-lg shadow-md hover:bg-indigo-700 transition-colors w-full md:w-auto">
                        <UserPlus size={18} className="mr-2" />
                        {t('addUser')}
                    </button>
                </div>

                <div className="mb-4 relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                        type="text"
                        placeholder={t('searchPlaceholder')}
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 block w-full px-3 py-3 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 placeholder-slate-500 text-slate-900 dark:text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>

                <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                            <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                                <tr>
                                    <th scope="col" className="px-6 py-3">{t('table.name')}</th>
                                    <th scope="col" className="px-6 py-3">{t('table.email')}</th>
                                    <th scope="col" className="px-6 py-3">{t('table.role')}</th>
                                    <th scope="col" className="px-6 py-3 text-right">{t('table.actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr>
                                        <td colSpan="4" className="text-center py-8">
                                            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-500 mx-auto"></div>
                                        </td>
                                    </tr>
                                ) : (
                                    filteredUsers.map(user => (
                                        <tr key={user._id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/50">
                                            <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{user.name}</td>
                                            <td className="px-6 py-4">{user.email}</td>
                                            <td className="px-6 py-4">
                                                <span className="capitalize inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800 dark:bg-indigo-500/20 dark:text-indigo-300">
                                                    <Shield size={14} className="mr-1.5" />
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right space-x-2">
                                                <button onClick={() => handleEdit(user)} className="p-2 text-slate-500 hover:text-blue-600 rounded-full hover:bg-blue-100 dark:hover:bg-blue-500/20 dark:hover:text-blue-400">
                                                    <Edit size={16} />
                                                </button>
                                                <button onClick={() => handleDelete(user._id)} className="p-2 text-slate-500 hover:text-red-600 rounded-full hover:bg-red-100 dark:hover:bg-red-500/20 dark:hover:text-red-400">
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </motion.div>

            {selectedUser && (
                <EditUserModal
                    user={selectedUser}
                    onClose={() => setSelectedUser(null)}
                    onUserUpdated={fetchUsers}
                />
            )}

            <AddUserModal
                isOpen={isAddModalOpen}
                onClose={() => setAddModalOpen(false)}
                onUserAdded={fetchUsers}
            />
        </>
    );
}

