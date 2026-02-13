import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Rocket, BookOpen, User, Zap } from 'lucide-react';
import Button from '../ui/Button';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Habit Tracker', path: '/habit-dashboard', icon: Zap },
        { name: 'Learning Path', path: '/learning-dashboard', icon: BookOpen },
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3' : 'bg-transparent py-5'}`}>
            <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-premium-accent to-blue-600 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.3)] group-hover:scale-110 transition-transform duration-300">
                        <Rocket className="text-white" size={20} />
                    </div>
                    <div>
                        <h1 className="font-bold text-xl tracking-tight leading-none">Limitless</h1>
                        <p className="text-[10px] text-gray-400 tracking-widest uppercase">Coach & Learn</p>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center gap-2 text-sm font-medium transition-colors ${location.pathname.startsWith(link.path) ? 'text-premium-accent' : 'text-gray-400 hover:text-white'}`}
                        >
                            <link.icon size={16} />
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="hidden md:flex items-center gap-4">
                    <Link to="/login">
                        <Button variant="ghost" size="sm">Sign In</Button>
                    </Link>
                    <Link to="/register">
                        <Button size="sm" className="shadow-none">Get Started</Button>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10"
                    >
                        <div className="container mx-auto px-4 py-8 space-y-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className="flex items-center gap-3 text-lg font-medium text-gray-300 py-2"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <link.icon size={20} className="text-premium-accent" />
                                    {link.name}
                                </Link>
                            ))}
                            <hr className="border-white/10 my-4" />
                            <Link to="/login" onClick={() => setIsOpen(false)}>
                                <Button variant="secondary" className="w-full mb-3">Sign In</Button>
                            </Link>
                            <Link to="/register" onClick={() => setIsOpen(false)}>
                                <Button className="w-full">Get Started</Button>
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
