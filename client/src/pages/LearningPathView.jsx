import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Circle, ArrowRight, BookOpen, PlayCircle, FileText } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function LearningPathView() {
    const { id } = useParams();

    // Mock Data
    const path = {
        title: 'Mastering React.js',
        progress: 65,
        modules: [
            { id: 1, title: 'Introduction to JSX', status: 'completed', type: 'video', duration: '15m' },
            { id: 2, title: 'Components & Props', status: 'completed', type: 'article', duration: '20m' },
            { id: 3, title: 'State & Lifestyle', status: 'completed', type: 'quiz', duration: '30m' },
            { id: 4, title: 'Hooks Deep Dive', status: 'in-progress', type: 'video', duration: '45m' },
            { id: 5, title: 'Context API', status: 'locked', type: 'article', duration: '25m' },
            { id: 6, title: 'Performance Optimization', status: 'locked', type: 'project', duration: '1h' },
        ]
    };

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <div className="mb-8">
                <Link to="/learning-dashboard" className="text-gray-400 hover:text-white mb-4 inline-block">← Back to Dashboard</Link>
                <h1 className="text-4xl font-bold mb-2">{path.title}</h1>
                <div className="flex items-center gap-4">
                    <div className="flex-1 max-w-md bg-white/10 h-2 rounded-full overflow-hidden">
                        <div style={{ width: `${path.progress}%` }} className="bg-premium-accent h-full rounded-full" />
                    </div>
                    <span className="text-sm text-gray-400">{path.progress}% Complete</span>
                </div>
            </div>

            <div className="relative border-l-2 border-white/10 ml-4 md:ml-8 space-y-8 pb-12">
                {path.modules.map((module, index) => (
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        key={module.id}
                        className="relative pl-8 md:pl-12"
                    >
                        {/* Timeline Node */}
                        <div className={`absolute -left-[9px] top-6 w-4 h-4 rounded-full border-4 border-black ${module.status === 'completed' ? 'bg-premium-accent' :
                                module.status === 'in-progress' ? 'bg-white animate-pulse' : 'bg-gray-800'
                            }`} />

                        <Link to={`/topic/${module.id}`}>
                            <Card className={`group transition-all ${module.status === 'locked' ? 'opacity-50 grayscale' : 'hover:border-premium-accent/50 cursor-pointer'
                                }`}>
                                <div className="flex items-center justify-between flex-wrap gap-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${module.status === 'completed' ? 'bg-premium-accent/20 text-premium-accent' : 'bg-white/5'
                                            }`}>
                                            {module.type === 'video' ? <PlayCircle /> :
                                                module.type === 'quiz' ? <CheckCircle /> : <FileText />}
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg">{module.title}</h3>
                                            <p className="text-sm text-gray-400 flex items-center gap-2">
                                                <span className="capitalize">{module.type}</span> • {module.duration}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        {module.status === 'completed' ? (
                                            <span className="text-premium-accent font-medium flex items-center gap-2">
                                                <CheckCircle size={16} /> Completed
                                            </span>
                                        ) : module.status === 'in-progress' ? (
                                            <Button size="sm">Continue <ArrowRight size={16} className="ml-2" /></Button>
                                        ) : (
                                            <span className="text-gray-500 flex items-center gap-2">Locked</span>
                                        )}
                                    </div>
                                </div>
                            </Card>
                        </Link>
                    </motion.div>
                ))}
            </div>
        </div>
    );
}
