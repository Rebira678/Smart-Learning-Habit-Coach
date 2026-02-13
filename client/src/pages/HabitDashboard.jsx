import { motion } from 'framer-motion';
import { Plus, Check, TrendingUp, Calendar } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function HabitDashboard() {
    const habits = [
        { id: 1, name: 'Morning Meditation', streak: 12, completed: true },
        { id: 2, name: 'Read 30 Mins', streak: 5, completed: false },
        { id: 3, name: 'Drink 3L Water', streak: 20, completed: false },
    ];

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <header className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold">Habit Dashboard</h1>
                    <p className="text-gray-400">Track your progress and build consistency.</p>
                </div>
                <Button className="flex items-center gap-2">
                    <Plus size={18} /> New Habit
                </Button>
            </header>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="flex items-center gap-4 bg-premium-accent/5 border-premium-accent/20">
                    <div className="p-3 bg-premium-accent/10 rounded-xl text-premium-accent">
                        <TrendingUp size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Current Streak</p>
                        <p className="text-2xl font-bold">12 Days</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400">
                        <Check size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Completion Rate</p>
                        <p className="text-2xl font-bold">85%</p>
                    </div>
                </Card>
                <Card className="flex items-center gap-4">
                    <div className="p-3 bg-blue-500/10 rounded-xl text-blue-400">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Active Habits</p>
                        <p className="text-2xl font-bold">5</p>
                    </div>
                </Card>
            </div>

            {/* Today's Habits */}
            <div className="grid gap-4">
                {habits.map((habit) => (
                    <Card key={habit.id} className="flex items-center justify-between p-4 hover:bg-white/5 transition-colors">
                        <div className="flex items-center gap-4">
                            <button
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${habit.completed
                                        ? 'bg-premium-accent border-premium-accent text-black'
                                        : 'border-gray-500 text-transparent hover:border-premium-accent'
                                    }`}
                            >
                                <Check size={16} />
                            </button>
                            <div>
                                <h3 className={`font-medium ${habit.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                                    {habit.name}
                                </h3>
                                <p className="text-xs text-gray-500">{habit.streak} day streak</p>
                            </div>
                        </div>
                        <div className="text-gray-400 hover:text-white cursor-pointer">
                            •••
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
