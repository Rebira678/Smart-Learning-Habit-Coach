import Card from './Card';
import { motion } from 'framer-motion';

export default function StatsCard({ title, value, icon: Icon, trend, className }) {
    return (
        <Card className="relative overflow-hidden group">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-white/5 group-hover:bg-premium-accent/20 transition-colors duration-300">
                    <Icon className="w-6 h-6 text-gray-400 group-hover:text-premium-accent transition-colors duration-300" />
                </div>
                {trend && (
                    <span className={`text-xs font-bold ${trend > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {trend > 0 ? '+' : ''}{trend}%
                    </span>
                )}
            </div>

            <h3 className="text-gray-400 text-sm font-medium mb-1">{title}</h3>
            <p className="text-3xl font-bold text-white tracking-tight">{value}</p>

            {/* Decorative Glow */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-premium-accent/5 rounded-full blur-3xl group-hover:bg-premium-accent/10 transition-all duration-500" />
        </Card>
    );
}
