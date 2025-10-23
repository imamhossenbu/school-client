"use client";

import { createContext, useState, useEffect, useContext } from 'react';
import { useRouter } from 'next/navigation';
import api from '../lib/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);
    const [loading, setLoading] = useState(true); // Initial page load loading
    const [formLoading, setFormLoading] = useState(false); // For login/register forms
    const [error, setError] = useState(null); // To store any auth errors
    const router = useRouter();

    useEffect(() => {
        const storedToken = localStorage.getItem('school_token');
        if (storedToken) {
            setToken(storedToken);
            api.defaults.headers.Authorization = `Bearer ${storedToken}`;
            fetchUser();
        } else {
            setLoading(false);
        }
    }, []);

    const fetchUser = async () => {
        try {
            const res = await api.get('/api/users/me');
            setUser(res.data.data);
        } catch (err) {
            console.error("Failed to fetch user", err);
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        setFormLoading(true);
        setError(null);
        try {
            const res = await api.post('/api/auth/login', { email, password });
            const { token } = res.data;

            localStorage.setItem('school_token', token);
            setToken(token);
            api.defaults.headers.Authorization = `Bearer ${token}`;

            await fetchUser();
            router.push('/en');
            toast.success('Login Successful');
        } catch (err) {
            setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
        } finally {
            setFormLoading(false);
        }
    };

    const register = async (name, email, password) => {
        setFormLoading(true);
        setError(null);
        try {
            const res = await api.post('/api/auth/register', { name, email, password });
            const { token } = res.data;

            localStorage.setItem('school_token', token);
            setToken(token);
            api.defaults.headers.Authorization = `Bearer ${token}`;

            await fetchUser();
            router.push('/en');
            toast.success('Registration Successful');
        } catch (err) {
            // Backend theke আসা error message ta dekhabe
            setError(err.response?.data?.message || 'Registration failed. Please try again.');
        } finally {
            setFormLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('school_token');
        setUser(null);
        setToken(null);
        delete api.defaults.headers.Authorization;
        router.push('/en/login');
        toast.success('Logout Successful')
    };


    const forgotPassword = async (email, lang = 'en') => {
        const loadingToast = toast.loading(lang === 'bn' ? 'লিঙ্ক পাঠানো হচ্ছে...' : 'Sending link...');
        try {
            await api.post('/api/auth/forgotpassword', { email });
            toast.success(lang === 'bn' ? 'পাসওয়ার্ড রিসেট লিঙ্ক আপনার ইমেইলে পাঠানো হয়েছে।' : 'Password reset link sent to your email.', { id: loadingToast });
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Failed to send email.';
            toast.error(errorMessage, { id: loadingToast });
        }
    };

    const resetPassword = async (token, password, lang = 'en') => {
        const loadingToast = toast.loading(lang === 'bn' ? 'পাসওয়ার্ড পরিবর্তন করা হচ্ছে...' : 'Resetting password...');
        try {
            await api.put(`/api/auth/resetpassword/${token}`, { password });
            toast.success(lang === 'bn' ? 'পাসওয়ার্ড সফলভাবে পরিবর্তন হয়েছে!' : 'Password reset successful!', { id: loadingToast });
            router.push(`/${lang}/login`);
        } catch (err) {
            const errorMessage = err.response?.data?.message || 'Failed to reset password.';
            toast.error(errorMessage, { id: loadingToast });
        }
    };


    // Function to clear error messages manually
    const clearError = () => setError(null);

    return (
        <AuthContext.Provider value={{ user, token, login, register, logout, loading, formLoading, error, clearError, forgotPassword, resetPassword }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

