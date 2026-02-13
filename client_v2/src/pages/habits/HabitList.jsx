import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';
import { Search, Filter, MoreVertical, CheckCircle, XCircle, Flame } from 'lucide-react';

export default function HabitList() {
    return (
        <MainLayout>
            <PageHeader title="My Habits" description="Manage and track your daily routines." actions={<Button>+ New Habit</Button>} />

            <div className="flex gap-4 mb-6">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <Input placeholder="Search habits..." className="pl-10" />
                </div>
                <Button variant="secondary" className="flex items-center gap-2"><Filter size={18} /> Filter</Button>
            </div>

            <div className="space-y-4">
                {[
                    { name: 'Morning Meditation', streak: 12, category: 'Mindfulness', time: '07:00 AM', status: 'completed' },
                    { name: 'Read 30 Pages', streak: 5, category: 'Learning', time: '08:00 PM', status: 'pending' },
                    { name: 'Drink 3L Water', streak: 20, category: 'Health', time: 'All Day', status: 'completed' },
                    { name: 'Coding Practice', streak: 0, category: 'Career', time: '06:00 PM', status: 'missed' },
                ].map((habit, idx) => (
                    <Card key={idx} hoverEffect className="flex items-center justify-between p-4 group">
                        <div className="flex items-center gap-4">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${habit.status === 'completed' ? 'bg-green-500/10 text-green-400' :
                                    habit.status === 'missed' ? 'bg-red-500/10 text-red-400' : 'bg-white/5 text-gray-400'
                                }`}>
                                {habit.status === 'completed' ? <CheckCircle /> : habit.status === 'missed' ? <XCircle /> : <div className="w-5 h-5 rounded-full border-2 border-gray-500" />}
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg">{habit.name}</h3>
                                <div className="flex items-center gap-3 text-sm text-gray-400">
                                    <span className="flex items-center gap-1 text-orange-400"><Flame size={14} /> {habit.streak} Day Streak</span>
                                    <span>•</span>
                                    <span>{habit.time}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <Badge variant="secondary">{habit.category}</Badge>
                            <button className="p-2 hover:bg-white/10 rounded-lg transition-colors text-gray-400 hover:text-white">
                                <MoreVertical size={20} />
                            </button>
                        </div>
                    </Card>
                ))}
            </div>
        </MainLayout>
    );
}
