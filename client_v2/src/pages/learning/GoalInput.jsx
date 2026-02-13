import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import { Sparkles, Target, Clock, Globe } from 'lucide-react';

export default function GoalInput() {
    return (
        <MainLayout>
            <div className="max-w-4xl mx-auto">
                <PageHeader
                    title="Generate New Path"
                    description="Tell our AI what you want to learn, and we will build a custom curriculum for you."
                />

                <Card className="p-8 border-premium-accent/20 shadow-[0_0_30px_rgba(0,240,255,0.1)]">
                    <form className="space-y-8">
                        <div>
                            <label className="block text-lg font-bold text-white mb-2 flex items-center gap-2">
                                <Target className="text-premium-accent" size={20} />
                                What is your main learning goal?
                            </label>
                            <Input
                                placeholder="e.g., Become a Full Stack Developer, Learn Italian for travel..."
                                className="bg-white/5 border-white/10 focus:border-premium-accent h-16 text-lg"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center gap-2">
                                    <Clock className="text-purple-400" size={16} />
                                    Time Commitment
                                </label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-premium-accent">
                                    <option className="bg-premium-card">15 mins / day</option>
                                    <option className="bg-premium-card">30 mins / day</option>
                                    <option className="bg-premium-card">1 hour / day</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-300 mb-2 flex items-center gap-2">
                                    <Globe className="text-blue-400" size={16} />
                                    Preferred Language
                                </label>
                                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-premium-accent">
                                    <option className="bg-premium-card">English</option>
                                    <option className="bg-premium-card">Spanish</option>
                                    <option className="bg-premium-card">French</option>
                                </select>
                            </div>
                        </div>

                        <div className="pt-4">
                            <Button size="lg" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-premium-accent to-blue-600 hover:scale-[1.02] transition-transform">
                                <Sparkles className="fill-white" /> Generate Learning Path
                            </Button>
                            <p className="text-center text-xs text-gray-500 mt-4">
                                Uses Gemini AI to analyze requirements and build structured modules.
                            </p>
                        </div>
                    </form>
                </Card>
            </div>
        </MainLayout>
    );
}
