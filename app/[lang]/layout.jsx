"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { usePathname } from 'next/navigation';

export default function LangLayout({ children }) {
    const pathname = usePathname();

    // Check if the current route is part of any dashboard
    const isDashboardRoute = pathname.includes('/admin') ||
        pathname.includes('/teacher') ||
        pathname.includes('/student') ||
        pathname.includes('/guardian');

    if (isDashboardRoute) {
        // Dashboard page gulo te Navbar ba Footer dekhabe na,
        // shudhu page er content dekhabe. DashboardLayout nijer header dekhabe.
        return <>{children}</>;
    }

    // Public page gulo te (home, about, etc.) Navbar and Footer dekhabe
    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-1">
                {children}
            </main>
            <Footer />
        </div>
    );
}

