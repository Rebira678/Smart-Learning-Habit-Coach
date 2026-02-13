import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { CheckCircle, Lock, Circle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RoadmapView() {
    const modules = [
        { id: 1, title: 'Introduction to React', status: 'completed', lessons: 5 },
        { id: 2, title: 'Components & Props', status: 'completed', lessons: 8 },
        { id: 3, title: 'State & Lifecycle', status: 'active', lessons: 12 },
        { id: 4, title: 'Hooks Deep Dive', status: 'locked', lessons: 10 },
        { id: 5, title: 'Context API', status: 'locked', lessons: 6 },
        { id: 6, title: 'Performance Optimization', status: 'locked', lessons: 8 },
    ];

    return (
        <MainLayout>
            <PageHeader title="Curriculum Roadmap" description="Your step-by-step path to mastery." />

            <div className="max-w-3xl mx-auto relative">
                {/* Vertical Line */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />

                <div className="space-y-12">
                    {modules.map((module, index) => {
                        const isLeft = index % 2 === 0;
                        const statusColors = {
                            completed: 'bg-green-500 text-black',
                            active: 'bg-premium-accent text-black shadow-[0_0_20px_rgba(0,240,255,0.4)]',
                            locked: 'bg-white/10 text-gray-500',
                        };

                        return (
                            <div key={module.id} className={`relative flex items-center ${isLeft ? 'flex-row' : 'flex-row-reverse'} md:justify-between`}>
                                {/* Timeline Node */}
                                <div className={`absolute left-8 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center border-4 border-premium-dark z-10 ${statusColors[module.status]}`}>
                                    {module.status === 'completed' ? <CheckCircle size={20} /> : module.status === 'locked' ? <Lock size={18} /> : <Circle size={18} fill="currentColor" />}
                                </div>

                                {/* Content Card */}
                                <div className={`ml-20 md:ml-0 w-full md:w-[42%] ${isLeft ? 'md:text-right' : 'md:text-left'}`}>
                                    <Card className={`p-6 border transition-all duration-300 ${module.status === 'active' ? 'border-premium-accent/50 bg-premium-accent/5' : 'border-white/5 hover:border-white/20'}`}>
                                        <h3 className={`font-bold text-lg mb-2 ${module.status === 'active' ? 'text-premium-accent' : 'text-white'}`}>
                                            {module.title}
                                        </h3>
                                        <p className="text-sm text-gray-400 mb-4">{module.lessons} Lessons</p>

                                        {module.status !== 'locked' && (
                                            <Link to={`/learning/modules/${module.id}`}>
                                                <Button size="sm" variant={module.status === 'active' ? 'primary' : 'secondary'} className={`w-full md:w-auto ${isLeft ? 'ml-auto' : 'mr-auto'}`}>
                                                    {module.status === 'completed' ? 'Review' : 'Start Module'}
                                                </Button>
                                            </Link>
                                        )}
                                    </Card>
                                </div>

                                {/* Spacer for opposite side */}
                                <div className="hidden md:block w-[42%]" />
                            </div>
                        );
                    })}
                </div>
            </div>
        </MainLayout>
    );
}
