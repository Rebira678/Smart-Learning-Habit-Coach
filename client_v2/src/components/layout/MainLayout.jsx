import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import DashboardTopBar from './DashboardTopBar';
import { motion } from 'framer-motion';
import { LayoutDashboard, CheckSquare, Calendar, BookOpen, Settings, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';

export default function MainLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);
    const location = useLocation();

    const sidebarItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/habit-dashboard' },
        { icon: CheckSquare, label: 'My Habits', path: '/habits' },
        { icon: Calendar, label: 'Calendar', path: '/calendar' },
        { icon: BookOpen, label: 'Learning Path', path: '/learning-dashboard' },
        { icon: Settings, label: 'Settings', path: '/settings' },
    ];

    return (
        <div className="min-h-screen bg-premium-dark flex">
            {/* Sidebar */}
            <motion.aside
                animate={{ width: collapsed ? 80 : 250 }}
                className="hidden md:flex flex-col bg-black/40 backdrop-blur-xl border-r border-white/10 relative z-40 h-screen sticky top-0"
            >
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-premium-accent flex items-center justify-center">
                        <span className="font-bold text-black">L</span>
                    </div>
                    {!collapsed && <span className="font-bold text-xl text-white">Limitless</span>}
                </div>

                <nav className="flex-1 px-4 py-6 space-y-2">
                    {sidebarItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link key={item.path} to={item.path}>
                                <div className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-300 ${isActive ? 'bg-premium-accent/10 text-premium-accent' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}>
                                    <item.icon size={20} />
                                    {!collapsed && <span className="font-medium">{item.label}</span>}
                                </div>
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button onClick={() => setCollapsed(!collapsed)} className="w-full flex items-center justify-center p-2 text-gray-500 hover:text-white">
                        {collapsed ? <ChevronRight /> : <ChevronLeft />}
                    </button>
                </div>
            </motion.aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0">
                <DashboardTopBar />
                <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
                    {children}
                </main>
            </div>
        </div>
    );
}
