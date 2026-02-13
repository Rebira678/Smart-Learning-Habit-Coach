import { Check, Edit2, Trash2, Plus } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function HabitList() {
    const habits = [
        { id: 1, name: 'Morning Meditation', time: '07:00 AM', frequency: 'Daily', streak: 12 },
        { id: 2, name: 'Read 30 Mins', time: '09:00 PM', frequency: 'Daily', streak: 5 },
        { id: 3, name: 'Gym Workout', time: '06:00 PM', frequency: 'Mon, Wed, Fri', streak: 8 },
        { id: 4, name: 'Drink 3L Water', time: 'All Day', frequency: 'Daily', streak: 20 },
        { id: 5, name: 'Code Project', time: '08:00 PM', frequency: 'Weekdays', streak: 3 },
    ];

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">My Habits</h1>
                <Button className="flex items-center gap-2">
                    <Plus size={18} /> New Habit
                </Button>
            </div>

            <div className="grid gap-4">
                {habits.map((habit) => (
                    <Card key={habit.id} className="group hover:bg-white/5 transition-all">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-premium-accent/20 transition-colors">
                                    <span className="text-xl">🔥</span>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{habit.name}</h3>
                                    <div className="flex gap-3 text-sm text-gray-400">
                                        <span>{habit.time}</span>
                                        <span>•</span>
                                        <span>{habit.frequency}</span>
                                        <span>•</span>
                                        <span className="text-premium-accent">{habit.streak} Day Streak</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <Button variant="secondary" size="sm" className="bg-white/5 hover:bg-white/20">
                                    <Edit2 size={16} />
                                </Button>
                                <Button variant="secondary" size="sm" className="bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20">
                                    <Trash2 size={16} />
                                </Button>
                                <Button size="sm" className="ml-2">
                                    <Check size={16} />
                                </Button>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
