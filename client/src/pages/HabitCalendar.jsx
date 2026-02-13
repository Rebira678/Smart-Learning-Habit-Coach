import { ChevronLeft, ChevronRight } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function HabitCalendar() {
    const days = Array.from({ length: 35 }, (_, i) => ({
        date: i + 1,
        status: Math.random() > 0.7 ? 'missed' : Math.random() > 0.3 ? 'completed' : 'pending'
    }));

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold">Calendar</h1>
                <div className="flex items-center gap-4">
                    <Button variant="secondary" size="sm"><ChevronLeft size={20} /></Button>
                    <span className="text-xl font-medium">October 2023</span>
                    <Button variant="secondary" size="sm"><ChevronRight size={20} /></Button>
                </div>
            </div>

            <Card>
                <div className="grid grid-cols-7 gap-4 mb-4 text-center text-gray-400 font-medium">
                    <div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div><div>Sun</div>
                </div>
                <div className="grid grid-cols-7 gap-4">
                    {days.map((day, i) => (
                        <div
                            key={i}
                            className={`
                aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all hover:scale-105 cursor-pointer
                ${day.status === 'completed' ? 'bg-premium-accent text-black shadow-[0_0_15px_rgba(0,240,255,0.3)]' :
                                    day.status === 'missed' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                                        'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10'}
              `}
                        >
                            {day.date <= 31 ? day.date : ''}
                        </div>
                    ))}
                </div>
            </Card>

            <div className="mt-8 flex gap-6 text-sm text-gray-400 justify-center">
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-premium-accent" /> Completed
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/50" /> Missed
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-white/20" /> Pending
                </div>
            </div>
        </div>
    );
}
