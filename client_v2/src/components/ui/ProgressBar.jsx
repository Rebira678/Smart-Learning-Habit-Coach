import { motion } from 'framer-motion';

export default function ProgressBar({ value, max = 100, color = 'bg-premium-accent', className }) {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={`w-full h-2 bg-white/10 rounded-full overflow-hidden ${className}`}>
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentage}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className={`h-full ${color} shadow-[0_0_10px_rgba(0,240,255,0.5)]`}
            />
        </div>
    );
}
