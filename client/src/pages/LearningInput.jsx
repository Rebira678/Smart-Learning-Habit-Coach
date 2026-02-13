import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function LearningInput() {
    const [topic, setTopic] = useState('');
    const [goal, setGoal] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleGenerate = (e) => {
        e.preventDefault();
        setLoading(true);
        // Simulate AI Generation
        setTimeout(() => {
            setLoading(false);
            navigate('/learning-path/new'); // Navigate to generated path
        }, 2000);
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative px-4">
            {/* Background decoration */}
            <div className="absolute inset-0 overflow-hidden -z-10">
                <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl opacity-30 animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>

            <Card className="max-w-xl w-full backdrop-blur-xl bg-black/40 border-white/10">
                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-blue-400 bg-clip-text text-transparent mb-2">
                        Design Your Learning Path
                    </h1>
                    <p className="text-gray-400">Tell us what you want to master, and our AI will build a roadmap for you.</p>
                </div>

                <form onSubmit={handleGenerate} className="space-y-6">
                    <Input
                        label="What do you want to learn?"
                        placeholder="e.g. Machine Learning, Playing Guitar, French History..."
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        required
                    />

                    <div className="flex flex-col gap-2">
                        <label className="text-sm text-gray-400 font-medium ml-1">What is your main goal?</label>
                        <textarea
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-premium-accent/50 transition-all duration-300 min-h-[100px]"
                            placeholder="e.g. Build a portfolio project, Have a conversation, Pass an exam..."
                            value={goal}
                            onChange={(e) => setGoal(e.target.value)}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-gray-400 font-medium ml-1">Time per day</label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none cursor-pointer">
                                <option className="bg-black">15 mins</option>
                                <option className="bg-black">30 mins</option>
                                <option className="bg-black">1 hour</option>
                                <option className="bg-black">2+ hours</option>
                            </select>
                        </div>
                        <div className="flex flex-col gap-2">
                            <label className="text-sm text-gray-400 font-medium ml-1">Experience Level</label>
                            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none cursor-pointer">
                                <option className="bg-black">Beginner</option>
                                <option className="bg-black">Intermediate</option>
                                <option className="bg-black">Advanced</option>
                            </select>
                        </div>
                    </div>

                    <Button type="submit" className="w-full mt-4" disabled={loading}>
                        {loading ? (
                            <span className="flex items-center justify-center gap-2">
                                <span className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                                Generating Roadmap...
                            </span>
                        ) : 'Generate Path'}
                    </Button>
                </form>
            </Card>
        </div>
    );
}
