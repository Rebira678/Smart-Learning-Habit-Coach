import { Trophy, Medal, User } from 'lucide-react';
import Card from '../components/ui/Card';

export default function Leaderboard() {
    const leaders = [
        { rank: 1, name: 'Sarah J.', score: 2450, streak: 45 },
        { rank: 2, name: 'Mike T.', score: 2300, streak: 30 },
        { rank: 3, name: 'Alex R.', score: 2150, streak: 28 },
        { rank: 4, name: 'You', score: 1800, streak: 12 },
        { rank: 5, name: 'Emma W.', score: 1750, streak: 20 },
    ];

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <div className="text-center mb-10">
                <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent inline-block">
                    Leaderboard
                </h1>
                <p className="text-gray-400 mt-2">See who's consistent this month!</p>
            </div>

            <div className="max-w-3xl mx-auto space-y-4">
                {leaders.map((user) => (
                    <Card
                        key={user.rank}
                        className={`flex items-center justify-between p-4 ${user.rank === 4 ? 'border-premium-accent shadow-[0_0_20px_rgba(0,240,255,0.15)] transform scale-105' : 'hover:bg-white/5'}`}
                    >
                        <div className="flex items-center gap-6">
                            <div className="w-8 font-bold text-xl text-center text-gray-500">
                                {user.rank <= 3 ? <Medal className={`mx-auto ${user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-gray-400' : 'text-amber-700'}`} /> : user.rank}
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                    <User size={20} />
                                </div>
                                <div>
                                    <h3 className={`font-bold ${user.rank === 4 ? 'text-premium-accent' : 'text-white'}`}>{user.name}</h3>
                                    <p className="text-xs text-gray-500">{user.streak} day streak</p>
                                </div>
                            </div>
                        </div>
                        <div className="font-mono font-bold text-xl text-gray-300">
                            {user.score} <span className="text-xs text-gray-500 ml-1">XP</span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
}
