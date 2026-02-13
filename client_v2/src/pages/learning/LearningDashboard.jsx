import { Link } from 'react-router-dom';
import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import Badge from '../../components/ui/Badge';
import { BookOpen, Plus, PlayCircle, Clock, Award, ArrowRight } from 'lucide-react';

export default function LearningDashboard() {
    return (
        <MainLayout>
            <PageHeader
                title="Learning Dashboard"
                description="Master new skills with your personalized AI curriculum."
                actions={
                    <Link to="/learning/new">
                        <Button className="flex items-center gap-2 shadow-[0_0_20px_rgba(0,240,255,0.3)]">
                            <Plus size={18} /> Generate New Path
                        </Button>
                    </Link>
                }
            />

            {/* Active Course Hero */}
            <div className="mb-10">
                <Card className="relative overflow-hidden border-2 border-premium-accent/20">
                    <div className="absolute top-0 right-0 p-32 bg-premium-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                    <div className="relative z-10 p-6 md:p-8">
                        <div className="flex justify-between items-start mb-6">
                            <Badge variant="primary" className="mb-4">Current Focus</Badge>
                            <span className="text-gray-400 flex items-center gap-2 text-sm">
                                <Clock size={16} /> 2h 15m remaining
                            </span>
                        </div>

                        <h2 className="text-3xl font-bold text-white mb-2">Mastering React Performance</h2>
                        <p className="text-gray-400 max-w-2xl mb-8">
                            Advanced techniques for optimizing rendering, implementing virtualization, and managing state effectively.
                        </p>

                        <div className="flex flex-col md:flex-row items-center gap-8">
                            <div className="w-full md:w-1/3">
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-white">Overall Progress</span>
                                    <span className="text-premium-accent">65%</span>
                                </div>
                                <ProgressBar value={65} className="h-3" />
                            </div>

                            <div className="flex gap-4 w-full md:w-auto">
                                <Link to="/learning/modules/1">
                                    <Button className="w-full md:w-auto flex items-center gap-2">
                                        <PlayCircle size={20} /> Continue Learning
                                    </Button>
                                </Link>
                                <Button variant="secondary" className="w-full md:w-auto">
                                    View Syllabus
                                </Button>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>

            {/* My Paths Grid */}
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <BookOpen className="text-premium-accent" /> My Learning Paths
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { title: 'Financial Literacy 101', progress: 30, modules: 12, completed: 4, color: 'text-purple-400', bg: 'bg-purple-500/10' },
                    { title: 'System Design Interview', progress: 10, modules: 20, completed: 2, color: 'text-blue-400', bg: 'bg-blue-500/10' },
                    { title: 'Spanish for Beginners', progress: 0, modules: 15, completed: 0, color: 'text-yellow-400', bg: 'bg-yellow-500/10' },
                ].map((path, idx) => (
                    <Card key={idx} hoverEffect className="group cursor-pointer">
                        <div className="flex justify-between items-start mb-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${path.bg} ${path.color}`}>
                                <BookOpen size={24} />
                            </div>
                            <Button variant="ghost" size="sm" className="p-2 rounded-full hover:bg-white/10">
                                <ArrowRight size={16} />
                            </Button>
                        </div>

                        <h4 className="text-lg font-bold text-white mb-2 group-hover:text-premium-accent transition-colors">
                            {path.title}
                        </h4>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-6">
                            <span>{path.modules} Modules</span>
                            <span>•</span>
                            <span>{path.completed} Completed</span>
                        </div>

                        <div className="mt-auto">
                            <ProgressBar value={path.progress} />
                            <p className="text-right text-xs text-gray-400 mt-2">{path.progress}% Complete</p>
                        </div>
                    </Card>
                ))}
            </div>
        </MainLayout>
    );
}
