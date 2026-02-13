import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function HabitCalendar() {
    const days = Array.from({ length: 35 }, (_, i) => i + 1);

    return (
        <MainLayout>
            <PageHeader title="Calendar View" description="Visualize your consistency over time." />

            <Card className="p-6">
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-white">October 2023</h2>
                    <div className="flex gap-2">
                        <button className="p-2 hover:bg-white/10 rounded-lg"><ChevronLeft /></button>
                        <button className="p-2 hover:bg-white/10 rounded-lg"><ChevronRight /></button>
                    </div>
                </div>

                <div className="grid grid-cols-7 gap-4 mb-4 text-center text-gray-400 font-medium">
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => <div key={d}>{d}</div>)}
                </div>

                <div className="grid grid-cols-7 gap-4">
                    {days.map((day) => {
                        const isComplete = Math.random() > 0.3;
                        const isToday = day === 24;
                        return (
                            <div key={day} className={`aspect-square rounded-xl border border-white/5 p-2 flex flex-col justify-between transition-all hover:border-premium-accent/50 ${isToday ? 'bg-white/5' : ''}`}>
                                <span className={`text-sm ${isToday ? 'text-premium-accent font-bold' : 'text-gray-400'}`}>{day <= 31 ? day : ''}</span>
                                {day <= 31 && (
                                    <div className="flex gap-1 justify-end">
                                        {isComplete && <div className="w-2 h-2 rounded-full bg-green-500" />}
                                        {Math.random() > 0.5 && <div className="w-2 h-2 rounded-full bg-purple-500" />}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </Card>
        </MainLayout>
    );
}
