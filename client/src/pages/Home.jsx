import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
// import Background3D from '../components/3d/Background3D';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import { Target, Zap, TrendingUp, BookOpen } from 'lucide-react';

export default function Home() {
    return (
        <div className="min-h-screen relative overflow-hidden">
            {/* <Background3D /> */}

            {/* Hero Section */}
            <main className="container mx-auto px-4 pt-32 pb-20 z-10 relative">
                <div className="text-center max-w-4xl mx-auto mb-20">
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-blue-200 to-premium-accent bg-clip-text text-transparent mb-6 tracking-tight"
                    >
                        Master Your Life.
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto"
                    >
                        The premium AI-powered platform to build unbreakable habits and generate personalized learning paths for rapid growth.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-wrap justify-center gap-6"
                    >
                        <Link to="/habit-dashboard">
                            <Button size="lg" className="flex items-center gap-3">
                                <Zap className="w-5 h-5" />
                                Launch Habit Tracker
                            </Button>
                        </Link>
                        <Link to="/learning-input">
                            <Button size="lg" variant="secondary" className="flex items-center gap-3">
                                <BookOpen className="w-5 h-5" />
                                Generate Learning Path
                            </Button>
                        </Link>
                    </motion.div>
                </div>

                {/* Feature Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card hoverEffect className="bg-black/40 border-premium-accent/20">
                        <div className="w-12 h-12 bg-premium-accent/10 rounded-lg flex items-center justify-center mb-4 text-premium-accent">
                            <Zap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Smart Habit Tracking</h3>
                        <p className="text-gray-400">Track streaks, get AI coaching, and visualize your consistency with premium analytics.</p>
                    </Card>

                    <Card hoverEffect className="bg-black/40 border-purple-500/20">
                        <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4 text-purple-400">
                            <Target className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">AI Learning Paths</h3>
                        <p className="text-gray-400">Turn any goal into a step-by-step roadmap tailored to your schedule and experience level.</p>
                    </Card>

                    <Card hoverEffect className="bg-black/40 border-blue-500/20">
                        <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4 text-blue-400">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Gamified Progress</h3>
                        <p className="text-gray-400">Earn badges, compete on leaderboards, and unlock achievements as you grow.</p>
                    </Card>
                </div>
            </main>
        </div>
    );
}
