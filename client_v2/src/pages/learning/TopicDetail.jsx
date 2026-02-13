import MainLayout from '../../components/layout/MainLayout';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import { Play, CheckCircle, FileText, Download, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function TopicDetail() {
    return (
        <MainLayout>
            <div className="flex flex-col lg:flex-row gap-6 h-[calc(100vh-140px)]">
                {/* Main Content Area */}
                <div className="flex-1 flex flex-col overflow-y-auto pr-2">
                    <div className="aspect-video bg-black rounded-2xl border border-white/10 flex items-center justify-center group cursor-pointer relative overflow-hidden mb-6 shadow-2xl">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 border border-white/20 z-10">
                            <Play size={40} className="ml-1 text-white" />
                        </div>
                        <h2 className="absolute bottom-6 left-6 text-2xl font-bold text-white z-10">
                            Understanding the Virtual DOM
                        </h2>
                    </div>

                    <div className="flex items-center justify-between mb-6">
                        <Badge variant="primary" className="text-sm px-4 py-1">Module 1.2</Badge>
                        <div className="flex gap-3">
                            <Button variant="secondary" size="sm" className="flex items-center gap-2">
                                <CheckCircle size={16} /> Mark Complete
                            </Button>
                            <Link to="/learning/quiz/1">
                                <Button size="sm" className="flex items-center gap-2">
                                    Take Quiz
                                </Button>
                            </Link>
                        </div>
                    </div>

                    <Card className="p-6 mb-6">
                        <h3 className="text-xl font-bold text-white mb-4">Lesson Notes</h3>
                        <p className="text-gray-400 leading-relaxed space-y-4">
                            React creates a lightweight tree of JavaScript objects known as the Virtual DOM.
                            When state changes, it creates a new tree and diffs it with the previous one...
                        </p>
                    </Card>

                    <Card className="p-6">
                        <h3 className="text-xl font-bold text-white mb-4">Resources</h3>
                        <div className="space-y-3">
                            <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg hover:bg-white/10 cursor-pointer transition-colors">
                                <div className="flex items-center gap-3">
                                    <FileText className="text-blue-400" size={20} />
                                    <span className="text-gray-300">React Reconciliation Guide</span>
                                </div>
                                <Download size={16} className="text-gray-500" />
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Sidebar Curriculum */}
                <Card className="w-full lg:w-96 h-full overflow-hidden flex flex-col p-0 bg-black/40">
                    <div className="p-6 border-b border-white/10">
                        <h3 className="font-bold text-lg text-white">Course Content</h3>
                        <p className="text-sm text-gray-500">12 Lessons • 4h 30m</p>
                    </div>

                    <div className="flex-1 overflow-y-auto p-4 space-y-2">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className={`p-4 rounded-xl flex items-center gap-4 cursor-pointer transition-colors ${i === 2 ? 'bg-premium-accent/10 border border-premium-accent/20' : 'hover:bg-white/5 border border-transparent'}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i < 3 ? 'bg-green-500/20 text-green-400' : 'bg-white/10 text-gray-500'}`}>
                                    {i < 3 ? <CheckCircle size={16} /> : i}
                                </div>
                                <div>
                                    <p className={`text-sm font-medium ${i === 2 ? 'text-premium-accent' : 'text-gray-300'}`}>
                                        Lesson {i}: Core Concepts
                                    </p>
                                    <p className="text-xs text-gray-500">15 mins</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </MainLayout>
    );
}
