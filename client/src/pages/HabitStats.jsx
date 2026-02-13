import Card from '../components/ui/Card';

export default function HabitStats() {
    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <h1 className="text-3xl font-bold mb-8">Analytics & Insights</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card>
                    <h3 className="text-xl font-bold mb-4">Completion History</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[40, 60, 30, 80, 50, 90, 70].map((h, i) => (
                            <div key={i} className="w-full bg-premium-accent/20 rounded-t-lg relative group">
                                <div
                                    style={{ height: `${h}%` }}
                                    className="bg-premium-accent w-full absolute bottom-0 rounded-t-lg transition-all duration-500 group-hover:bg-white"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-sm text-gray-400">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </Card>

                <Card>
                    <h3 className="text-xl font-bold mb-4">Habit Distribution</h3>
                    <div className="flex items-center justify-center h-64">
                        <div className="w-48 h-48 rounded-full border-8 border-white/10 relative flex items-center justify-center">
                            <div className="absolute inset-0 rounded-full border-8 border-premium-accent border-t-transparent animate-spin-slow" />
                            <span className="text-2xl font-bold">85%</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
}
