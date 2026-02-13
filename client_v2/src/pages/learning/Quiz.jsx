import MainLayout from '../../components/layout/MainLayout';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import ProgressBar from '../../components/ui/ProgressBar';
import { ArrowRight, HelpCircle } from 'lucide-react';

export default function Quiz() {
    return (
        <MainLayout>
            <div className="max-w-3xl mx-auto pt-10">
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <span className="text-sm text-premium-accent font-bold uppercase tracking-wider">Quiz: Module 1</span>
                        <h1 className="text-3xl font-bold text-white">React Fundamentals</h1>
                    </div>
                    <div className="text-right">
                        <span className="text-2xl font-bold text-white">05:42</span>
                        <span className="text-xs text-gray-500 block">Time Remaining</span>
                    </div>
                </div>

                <div className="mb-8">
                    <div className="flex justify-between text-sm mb-2 text-gray-400">
                        <span>Question 3 of 10</span>
                        <span>30%</span>
                    </div>
                    <ProgressBar value={30} className="h-2" />
                </div>

                <Card className="p-8 mb-8 border-t-4 border-t-premium-accent">
                    <h2 className="text-xl font-medium text-white mb-8 leading-relaxed">
                        Which of the following hooks is used to perform side effects in a functional component?
                    </h2>

                    <div className="space-y-4">
                        {['useState', 'useEffect', 'useContext', 'useReducer'].map((opt) => (
                            <div key={opt} className="group p-4 rounded-xl border border-white/10 hover:border-premium-accent/50 hover:bg-premium-accent/5 cursor-pointer transition-all duration-200 flex items-center justify-between">
                                <span className="text-gray-300 group-hover:text-white font-mono text-lg">{opt}</span>
                                <div className="w-5 h-5 rounded-full border-2 border-gray-600 group-hover:border-premium-accent" />
                            </div>
                        ))}
                    </div>
                </Card>

                <div className="flex justify-between items-center">
                    <Button variant="ghost">Previous Question</Button>
                    <Button className="px-8 shadow-[0_0_20px_rgba(0,240,255,0.2)]">
                        Next Question <ArrowRight size={18} className="ml-2" />
                    </Button>
                </div>
            </div>
        </MainLayout>
    );
}
