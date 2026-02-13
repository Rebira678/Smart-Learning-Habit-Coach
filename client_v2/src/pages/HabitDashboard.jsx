import MainLayout from '../components/layout/MainLayout';
import PageHeader from '../components/ui/PageHeader';
import StatsCard from '../components/ui/StatsCard';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import ProgressBar from '../components/ui/ProgressBar';
import Badge from '../components/ui/Badge';
import { Zap, Trophy, Clock, Target, CheckCircle, Plus } from 'lucide-react';

export default function HabitDashboard() {
    return (
        <MainLayout>
            <PageHeader
                title="Habit Dashboard"
                description="Track your daily progress and stay consistent."
                actions={
                    <Button className="flex items-center gap-2">
                        <Plus size={18} /> New Habit
                    </Button>
                }
            />

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard title="Current Streak" value="12 Days" icon={Zap} trend={15} />
                <StatsCard title="Completion Rate" value="85%" icon={Target} trend={5} />
                <StatsCard title="Total Habits" value="8" icon={CheckCircle} />
                <StatsCard title="Time Invested" value="42h" icon={Clock} trend={12} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Today's Habits */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-white mb-4">Today's Focus</h2>
                    {[
                        { name: 'Morning Meditation', time: '07:00 AM', category: 'Mindfulness', progress: 100, status: 'Completed' },
                        { name: 'Read 30 Pages', time: '08:00 PM', category: 'Learning', progress: 45, status: 'In Progress' },
                        { name: 'Workout', time: '06:00 PM', category: 'Health', progress: 0, status: 'Pending' },
                    ].map((habit, idx) => (
                        <Card key={idx} hoverEffect className="flex items-center justify-between p-4 group">
                            <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${habit.progress === 100 ? 'bg-green-500/10 text-green-400' : 'bg-white/5 text-gray-400'}`}>
                                    <CheckCircle />
                                </div>
                                <div>
                                    <h3 className="font-bold text-white group-hover:text-premium-accent transition-colors">{habit.name}</h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-500">
                                        <span>{habit.time}</span>
                                        <span>•</span>
                                        <Badge variant="secondary">{habit.category}</Badge>
                                    </div>
                                </div>
                            </div>
                            <div className="w-1/3">
                                <div className="flex justify-between text-xs text-gray-400 mb-1">
                                    <span>Progress</span>
                                    <span>{habit.progress}%</span>
                                </div>
                                <ProgressBar value={habit.progress} color={habit.progress === 100 ? 'bg-green-500' : 'bg-premium-accent'} />
                            </div>
                        </Card>
                    ))}
                </div>

                {/* Leaderboard or specialized widget */}
                <Card className="h-fit">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <Trophy className="text-yellow-400" size={20} /> Top Performers
                        </h3>
                        <Button variant="ghost" size="sm">View All</Button>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className={`font-bold w-6 text-center ${i === 1 ? 'text-yellow-400' : 'text-gray-500'}`}>#{i}</span>
                                    <div className="w-8 h-8 rounded-full bg-white/10" />
                                    <span className="text-sm text-gray-300">User {100 + i}</span>
                                </div>
                                <span className="text-xs font-mono text-premium-accent">{9000 - i * 150} XP</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </MainLayout>
    );
}
