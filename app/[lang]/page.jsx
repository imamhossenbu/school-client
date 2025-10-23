"use client";

import { useAuth } from "../../context/AuthContext";

export default function DashboardPage() {
    const { user } = useAuth();

    return (
        <div className="bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-gray-800">
                Welcome back, {user ? user.name : 'User'}!
            </h1>
            <p className="mt-2 text-gray-600">
                This is your central dashboard. From here, you can manage all school activities.
            </p>
        </div>
    );
}
