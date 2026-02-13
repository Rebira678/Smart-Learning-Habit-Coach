import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, User } from 'lucide-react';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Habits', path: '/habit-dashboard' },
        { name: 'Learning', path: '/learning-dashboard' },
        { name: 'Community', path: '/leaderboard' },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/50 backdrop-blur-xl border-b border-white/10' : 'bg-transparent'}`}>
            <div className="container mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold tracking-tighter">
                    LEVEL<span className="text-premium-accent">UP</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`text-sm font-medium transition-colors hover:text-premium-accent ${location.pathname === link.path ? 'text-premium-accent' : 'text-gray-300'}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <Link to="/profile">
                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-premium-accent hover:text-black transition-colors">
                            <User className="w-4 h-4" />
                        </div>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="md:hidden bg-black/90 backdrop-blur-xl border-t border-white/10"
                >
                    <div className="flex flex-col p-6 gap-4">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                onClick={() => setIsOpen(false)}
                                className="text-lg font-medium text-gray-300 hover:text-premium-accent"
                            >
                                {link.name}
                            </Link>
                        ))}
                        <Link
                            to="/profile"
                            onClick={() => setIsOpen(false)}
                            className="text-lg font-medium text-gray-300 hover:text-premium-accent"
                        >
                            Profile
                        </Link>
                    </div>
                </motion.div>
            )}
        </nav>
    );
}
