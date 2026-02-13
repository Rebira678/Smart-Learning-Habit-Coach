import { BookOpen, Trophy, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function LearningDashboard() {
    const paths = [
        { id: 1, title: 'Mastering React.js', progress: 65, totalModules: 12, completedModules: 8 },
        { id: 2, title: 'Financial Literacy 101', progress: 30, totalModules: 10, completedModules: 3 },
    ];

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <header className="flex justify-between items-center mb-12">
                <div>
                    <h1 className="text-3xl font-bold">Learning Dashboard</h1>
                    <p className="text-gray-400">Your personalized roadmap to mastery.</p>
                </div>
                <Link to="/learning-input">
                    <Button className="flex items-center gap-2">
                        <BookOpen size={18} /> Generate New Path
                    </Button>
                </Link>
            </header>

            {/* Active Paths */}
            <h2 className="text-xl font-bold mb-6">Active Learning Paths</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {paths.map((path) => (
                    <Card key={path.id} hoverEffect className="group cursor-pointer border-l-4 border-l-premium-accent">
                        <h3 className="text-xl font-bold mb-2 group-hover:text-premium-accent transition-colors">{path.title}</h3>
                        <div className="flex items-center gap-4 text-sm text-gray-400 mb-4">
                            <span className="flex items-center gap-1"><BookOpen size={14} /> {path.completedModules}/{path.totalModules} Units</span>
                            <span className="flex items-center gap-1"><Clock size={14} /> 2h left</span>
                        </div>

                        <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden mb-4">
                            <div style={{ width: `${path.progress}%` }} className="bg-premium-accent h-full rounded-full" />
                        </div>

                        <div className="flex justify-between items-center">
                            <span className="text-sm font-medium">{path.progress}% Complete</span>
                            <Link to={`/learning-path/${path.id}`} className="p-2 rounded-full bg-white/5 hover:bg-white/20 transition-colors">
                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </Card>
                ))}

                {/* Create New Placeholder Card */}
                <Link to="/learning-input">
                    <Card hoverEffect className="h-full flex flex-col items-center justify-center border-dashed border-white/20 hover:border-premium-accent/50 bg-transparent">
                        <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                            <Plus size={24} />
                        </div>
                        <p className="font-bold">Create New Path</p>
                    </Card>
                </Link>
            </div>

            {/* Suggested Topics (AI) */}
            <h2 className="text-xl font-bold mb-6">AI Recommendations</h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {['Advanced TypeScript', 'Mindfulness Basics', 'Investment Strategies', 'Public Speaking'].map((topic, i) => (
                    <Card key={i} className="hover:bg-white/5 cursor-pointer">
                        <h4 className="font-bold mb-2">{topic}</h4>
                        <p className="text-xs text-gray-400">Based on your interests</p>
                    </Card>
                ))}
            </div>
        </div>
    );
}

function Plus({ size }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
    )
}
