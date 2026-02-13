import { useParams, Link } from 'react-router-dom';
import { Play, FileText, CheckCircle, ChevronRight } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function TopicDetail() {
    const { id } = useParams();

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <div className="max-w-4xl mx-auto">
                <Link to="/learning-path/1" className="text-gray-400 hover:text-white mb-6 inline-block">← Back to Roadmap</Link>

                <div className="aspect-video bg-black/50 rounded-2xl border border-white/10 mb-8 flex items-center justify-center relative overflow-hidden group">
                    {/* Placeholder for video content */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                    <Button variant="primary" className="rounded-full w-16 h-16 flex items-center justify-center pl-1 shadow-[0_0_30px_rgba(0,240,255,0.3)] z-10 group-hover:scale-110">
                        <Play size={32} fill="black" className="text-black" />
                    </Button>
                    <div className="absolute bottom-6 left-6 text-white z-10">
                        <h1 className="text-3xl font-bold">Introduction to JSX</h1>
                        <p className="text-gray-300">Module 1 • 15 mins</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <h2 className="text-xl font-bold mb-4">Lesson Overview</h2>
                            <p className="text-gray-300 leading-relaxed mb-4">
                                JSX is a syntax extension for JavaScript. It looks like HTML but it's actually JavaScript syntax.
                                In this lesson, we will explore how JSX works under the hood and why it is the preferred way to write UI in React.
                            </p>
                            <h3 className="font-bold mb-2">Key Takeaways:</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>Understanding JSX syntax</li>
                                <li>Embedding expressions</li>
                                <li>Specifying attributes</li>
                                <li>How JSX transforms to JavaScript</li>
                            </ul>
                        </Card>

                        <Card>
                            <h2 className="text-xl font-bold mb-4">Resources</h2>
                            <div className="space-y-3">
                                <a href="#" className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                    <FileText className="text-premium-accent" size={20} />
                                    <span>Official React Documentation</span>
                                    <ChevronRight className="ml-auto text-gray-500" size={16} />
                                </a>
                                <a href="#" className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
                                    <FileText className="text-blue-400" size={20} />
                                    <span>JSX In Depth Guide</span>
                                    <ChevronRight className="ml-auto text-gray-500" size={16} />
                                </a>
                            </div>
                        </Card>
                    </div>

                    <div className="space-y-6">
                        <Card>
                            <h3 className="font-bold mb-4">Progress</h3>
                            <Button className="w-full mb-3 flex items-center justify-center gap-2">
                                <CheckCircle size={18} /> Mark as Complete
                            </Button>
                            <Button variant="secondary" className="w-full">
                                Next Lesson →
                            </Button>
                        </Card>

                        <Card>
                            <h3 className="font-bold mb-4">Notes</h3>
                            <textarea
                                className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-3 text-sm focus:outline-none focus:border-premium-accent/50 resize-none"
                                placeholder="Take notes here..."
                            />
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
