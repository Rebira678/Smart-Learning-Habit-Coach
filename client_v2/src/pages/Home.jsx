import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';
import Background3D from '../components/3d/Background3D';
import StatsCard from '../components/ui/StatsCard';
import { Zap, BookOpen, Target, TrendingUp, ArrowRight, CheckCircle, Star, Users, Shield, Cpu, Globe } from 'lucide-react';

export default function Home() {
    const { scrollYProgress } = useScroll();
    const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

    const fadeInUp = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <div className="relative min-h-screen overflow-hidden text-white font-sans selection:bg-premium-accent selection:text-black">
            <Background3D />

            {/* SECTION 1: HERO */}
            <header className="container mx-auto px-4 pt-32 pb-20 z-10 relative">
                <div className="text-center max-w-5xl mx-auto mb-20">
                    <motion.div initial="hidden" animate="visible" transition={{ staggerChildren: 0.2 }}>
                        <motion.div variants={fadeInUp} className="flex justify-center mb-6">
                            <Badge variant="primary" className="px-4 py-2 text-sm backdrop-blur-md border-premium-accent/50">
                                ✨ New: AI Learning Paths 2.0
                            </Badge>
                        </motion.div>

                        <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-white via-cyan-200 to-premium-accent bg-clip-text text-transparent mb-8 tracking-tight leading-[1.1]">
                            Master Your Habits.<br />Unlock Your Future.
                        </motion.h1>

                        <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
                            The only platform that combines <span className="text-white font-bold">behavioral science</span> with <span className="text-white font-bold">AI-driven curriculum generation</span>. Build atomic habits and learn any skill 3x faster.
                        </motion.p>

                        <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row justify-center gap-6">
                            <Link to="/register">
                                <Button size="lg" className="w-full sm:w-auto shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_50px_rgba(0,240,255,0.6)] flex items-center justify-center gap-3 text-lg py-6 px-10">
                                    <Zap className="w-6 h-6" /> Get Started Free
                                </Button>
                            </Link>
                            <Link to="/learning-dashboard">
                                <Button size="lg" variant="secondary" className="w-full sm:w-auto flex items-center justify-center gap-3 group text-lg py-6 px-10">
                                    <BookOpen className="w-6 h-6 group-hover:text-premium-accent transition-colors" /> Explore Courses
                                </Button>
                            </Link>
                        </motion.div>
                    </motion.div>
                </div>

                {/* SECTION 2: SOCIAL PROOF / STATS TICKER */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto border-t border-b border-white/5 py-8"
                >
                    {[
                        { label: 'Active Users', value: '10k+' },
                        { label: 'Habits Tracked', value: '2.5M' },
                        { label: 'Courses Generated', value: '50k' },
                        { label: 'Completion Rate', value: '94%' },
                    ].map((stat, i) => (
                        <div key={i} className="text-center">
                            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
                            <p className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>
            </header>

            {/* SECTION 3: FEATURES GRID (GLASSMORPHISM) */}
            <section className="container mx-auto px-4 py-24 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white mb-4">Why Limitless?</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">We don't just track tasks. We engineer high-performance lifestyles using advanced technology.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <Card hoverEffect className="bg-premium-card/40 backdrop-blur-xl border-white/10 p-8">
                        <div className="w-14 h-14 bg-premium-accent/10 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                            <Target className="w-8 h-8 text-premium-accent" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-white">AI Habit Coaching</h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Our AI analyzes your patterns and suggests micro-adjustments to maximize consistency. It's like having a personal accountability partner 24/7.
                        </p>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-premium-accent" /> Smart Reminders</li>
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-premium-accent" /> Streak Recovery</li>
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-premium-accent" /> Integration with Health Apps</li>
                        </ul>
                    </Card>

                    <Card hoverEffect className="bg-premium-card/40 backdrop-blur-xl border-white/10 p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 p-32 bg-purple-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />
                        <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(168,85,247,0.2)]">
                            <Cpu className="w-8 h-8 text-purple-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-white">Generative Learning</h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Stop searching for tutorials. Tell us what you want to learn, and we generate a structured, interactive curriculum instantly.
                        </p>
                        <ul className="space-y-3 text-gray-300 relative z-10">
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-purple-400" /> Custom Roadmaps</li>
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-purple-400" /> Auto-Generated Quizzes</li>
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-purple-400" /> Resource Aggregation</li>
                        </ul>
                    </Card>

                    <Card hoverEffect className="bg-premium-card/40 backdrop-blur-xl border-white/10 p-8">
                        <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                            <TrendingUp className="w-8 h-8 text-blue-400" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4 text-white">Deep Analytics</h3>
                        <p className="text-gray-400 leading-relaxed mb-6">
                            Visualize your transformation. We track 30+ data points to show you exactly where you're improving and where you stall.
                        </p>
                        <ul className="space-y-3 text-gray-300">
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-blue-400" /> Heatmaps & Trends</li>
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-blue-400" /> Correlations</li>
                            <li className="flex items-center gap-2"><CheckCircle size={16} className="text-blue-400" /> Exportable Data</li>
                        </ul>
                    </Card>
                </div>
            </section>

            {/* SECTION 4: HOW IT WORKS / TIMELINE */}
            <section className="container mx-auto px-4 py-24 bg-black/30 md:rounded-3xl border border-white/5 relative overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gradient-to-br from-premium-accent/5 to-purple-500/5 pointer-events-none" />

                <div className="text-center mb-16 relative z-10">
                    <h2 className="text-4xl font-bold text-white mb-4">Your Path to Mastery</h2>
                    <p className="text-gray-400">Three simple steps to redefine your lifestyle.</p>
                </div>

                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                    {[
                        { step: '01', title: 'Define', desc: 'Set your habits or learning goals. Be specific or let AI help you.' },
                        { step: '02', title: 'Execute', desc: 'Follow the daily plan. Track progress with one click.' },
                        { step: '03', title: 'Optimize', desc: 'Review insights, adjust difficulty, and maintain your streak.' },
                    ].map((item, i) => (
                        <div key={i} className="text-center relative">
                            <div className="text-8xl font-bold text-white/5 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/4 pointer-events-none">
                                {item.step}
                            </div>
                            <div className="relative z-10">
                                <div className="w-4 h-4 rounded-full bg-premium-accent mx-auto mb-6 shadow-[0_0_15px_rgba(0,240,255,1)]" />
                                <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 5: APP PREVIEW / DEMO */}
            <section className="container mx-auto px-4 py-24">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="lg:w-1/2">
                        <Badge variant="primary" className="mb-4">Live Demo</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                            A Dashboard That <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-premium-accent to-purple-500">Actually Motivates You.</span>
                        </h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            Experience the difference of a premium interface designed for focus. Dark mode by default, keyboard shortcuts for everything, and instant feedback loops.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                <h4 className="font-bold text-white mb-1">Total Focus</h4>
                                <p className="text-sm text-gray-500">No ads, no distractions.</p>
                            </div>
                            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
                                <h4 className="font-bold text-white mb-1">Gamified</h4>
                                <p className="text-sm text-gray-500">Earn XP and badges.</p>
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/2 relative">
                        <div className="absolute -inset-4 bg-gradient-to-r from-premium-accent to-purple-600 rounded-2xl blur-2xl opacity-30 animate-pulse" />
                        <div className="relative bg-black rounded-2xl border border-white/10 p-2 shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700 ease-out">
                            <img src="https://images.unsplash.com/photo-1616469829581-73993eb86b02?q=80&w=2070&auto=format&fit=crop" alt="Dashboard Preview" className="rounded-lg opacity-80" />

                            {/* Floating UI Elements */}
                            <div className="absolute -left-10 top-20 bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl">
                                <span className="flex items-center gap-2 text-green-400 font-bold mb-1"><Zap size={16} /> Streak Saved!</span>
                                <p className="text-xs text-white">45 Days</p>
                            </div>

                            <div className="absolute -right-5 bottom-20 bg-black/80 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-xl">
                                <span className="flex items-center gap-2 text-premium-accent font-bold mb-1"><CheckCircle size={16} /> Module Complete</span>
                                <p className="text-xs text-white">+150 XP</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5.5: GAMIFICATION & REWARDS (NEW) */}
            <section className="container mx-auto px-4 py-24 relative overflow-hidden">
                <div className="absolute inset-0 bg-premium-accent/5 skew-y-3 transform scale-110 pointer-events-none" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-16 max-w-6xl mx-auto">
                    <div className="md:w-1/2 order-2 md:order-1">
                        <div className="grid grid-cols-2 gap-4">
                            <Card className="bg-black/80 backdrop-blur-xl border-premium-accent/30 p-6 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center mb-4 shadow-lg shadow-yellow-500/20">
                                    <Star className="text-white w-8 h-8" fill="currentColor" />

                                </div>
                                <h4 className="font-bold text-white mb-1">Consistency King</h4>
                                <p className="text-xs text-gray-400">7 Day Streak</p>
                            </Card>
                            <Card className="bg-black/80 backdrop-blur-xl border-purple-500/30 p-6 flex flex-col items-center text-center transform translate-y-8 hover:translate-y-6 transition-transform duration-300">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-4 shadow-lg shadow-purple-500/20">
                                    <Zap className="text-white w-8 h-8" fill="currentColor" />
                                </div>
                                <h4 className="font-bold text-white mb-1">Early Riser</h4>
                                <p className="text-xs text-gray-400">5am Club</p>
                            </Card>
                            <Card className="bg-black/80 backdrop-blur-xl border-blue-500/30 p-6 flex flex-col items-center text-center transform hover:-translate-y-2 transition-transform duration-300">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
                                    <BookOpen className="text-white w-8 h-8" />
                                </div>
                                <h4 className="font-bold text-white mb-1">Polymath</h4>
                                <p className="text-xs text-gray-400">3 Courses Done</p>
                            </Card>
                            <Card className="bg-black/80 backdrop-blur-xl border-green-500/30 p-6 flex flex-col items-center text-center transform translate-y-8 hover:translate-y-6 transition-transform duration-300">
                                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center mb-4 shadow-lg shadow-green-500/20">
                                    <Target className="text-white w-8 h-8" />
                                </div>
                                <h4 className="font-bold text-white mb-1">Goal Crusher</h4>
                                <p className="text-xs text-gray-400">100% Completion</p>
                            </Card>
                        </div>
                    </div>

                    <div className="md:w-1/2 order-1 md:order-2 text-center md:text-left">
                        <Badge variant="secondary" className="mb-4 bg-yellow-500/10 text-yellow-400 border-yellow-500/20">Level Up Your Life</Badge>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Addictive by Design.</h2>
                        <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                            We turn self-improvement into a game you actually want to play. Earn XP, unlock exclusive badges, and climb the global leaderboard as you build better habits.
                        </p>

                        <div className="space-y-4">
                            <div className="bg-white/5 rounded-xl p-4 flex items-center justify-between border border-white/10">
                                <div>
                                    <p className="text-sm text-gray-400 mb-1">Next Rank: <span className="text-white font-bold">Grandmaster</span></p>
                                    <div className="w-64 h-2 bg-white/10 rounded-full overflow-hidden">
                                        <div className="h-full bg-gradient-to-r from-premium-accent to-purple-500 w-[75%]" />
                                    </div>
                                </div>
                                <span className="text-2xl font-bold text-white">Lvl 42</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6: TESTIMONIALS */}
            <section className="container mx-auto px-4 py-24 relative z-10">
                <h2 className="text-center text-4xl font-bold text-white mb-16">Joined by 10,000+ Achievers</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { name: "Alex Chen", role: "Software Engineer", quote: "The AI learning path generator saved me 100+ hours of curriculum planning. I learned Rust in 3 weeks." },
                        { name: "Sarah Jenkins", role: "Medical Student", quote: "Managing my study habits was impossible until I found this app. The analytics are a game changer." },
                        { name: "David Miller", role: "Entrepreneur", quote: "The interface is simply beautiful. It makes me want to log in and check off my habits every single day." },
                    ].map((user, i) => (
                        <Card key={i} className="p-8 bg-white/5 border-white/5">
                            <div className="flex gap-1 mb-4 text-yellow-400">
                                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                            </div>
                            <p className="text-gray-300 mb-6 italic">"{user.quote}"</p>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900" />
                                <div>
                                    <h4 className="font-bold text-white text-sm">{user.name}</h4>
                                    <p className="text-xs text-gray-500">{user.role}</p>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            </section>

            {/* SECTION 7: PRICING */}
            <section className="container mx-auto px-4 py-24 text-center">
                <h2 className="text-4xl font-bold text-white mb-6">Invest in Yourself</h2>
                <p className="text-gray-400 mb-16 max-w-2xl mx-auto">Start for free, upgrade for mastery. No hidden fees.</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    <Card className="p-8 border-white/5 hover:border-white/20 transition-colors">
                        <h3 className="text-xl font-bold text-white mb-2">Starter</h3>
                        <div className="text-4xl font-bold text-white mb-6">$0<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                        <ul className="space-y-4 text-left text-gray-400 mb-8">
                            <li className="flex gap-2"><CheckCircle size={18} /> 3 Habits</li>
                            <li className="flex gap-2"><CheckCircle size={18} /> 1 Learning Path</li>
                            <li className="flex gap-2"><CheckCircle size={18} /> Basic Stats</li>
                        </ul>
                        <Button variant="secondary" className="w-full">Get Started</Button>
                    </Card>

                    <Card className="p-8 border-premium-accent relative overflow-hidden transform md:-translate-y-4">
                        <div className="absolute top-0 inset-x-0 bg-premium-accent text-black text-xs font-bold py-1">MOST POPULAR</div>
                        <h3 className="text-xl font-bold text-white mb-2 mt-4">Pro</h3>
                        <div className="text-4xl font-bold text-white mb-6">$12<span className="text-lg text-gray-500 font-normal">/mo</span></div>
                        <ul className="space-y-4 text-left text-gray-300 mb-8">
                            <li className="flex gap-2"><CheckCircle size={18} className="text-premium-accent" /> Unlimited Habits</li>
                            <li className="flex gap-2"><CheckCircle size={18} className="text-premium-accent" /> Unlimited Learning Paths</li>
                            <li className="flex gap-2"><CheckCircle size={18} className="text-premium-accent" /> AI Coach Access</li>
                            <li className="flex gap-2"><CheckCircle size={18} className="text-premium-accent" /> Advanced Analytics</li>
                        </ul>
                        <Button className="w-full shadow-[0_0_20px_rgba(0,240,255,0.4)]">Upgrade to Pro</Button>
                    </Card>

                    <Card className="p-8 border-white/5 hover:border-white/20 transition-colors">
                        <h3 className="text-xl font-bold text-white mb-2">Lifetime</h3>
                        <div className="text-4xl font-bold text-white mb-6">$299<span className="text-lg text-gray-500 font-normal">/once</span></div>
                        <ul className="space-y-4 text-left text-gray-400 mb-8">
                            <li className="flex gap-2"><CheckCircle size={18} /> All Pro Features</li>
                            <li className="flex gap-2"><CheckCircle size={18} /> Early Access</li>
                            <li className="flex gap-2"><CheckCircle size={18} /> Lifetime Updates</li>
                        </ul>
                        <Button variant="secondary" className="w-full">Get Lifetime</Button>
                    </Card>
                </div>
            </section>

            {/* SECTION 8: FOOTER */}
            <footer className="border-t border-white/10 bg-black/50 pt-16 pb-8">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-2xl font-bold text-white mb-8">Ready to Level Up?</h2>
                    <div className="flex justify-center gap-6 mb-12">
                        <Globe className="text-gray-500 hover:text-white transition-colors cursor-pointer" />
                        <Users className="text-gray-500 hover:text-white transition-colors cursor-pointer" />
                        <Shield className="text-gray-500 hover:text-white transition-colors cursor-pointer" />
                    </div>
                    <p className="text-gray-600 text-sm">© 2024 Smart Learning & Habit Coach. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
