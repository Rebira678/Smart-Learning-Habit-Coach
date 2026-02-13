import { twMerge } from 'tailwind-merge';

export default function Badge({ children, variant = 'primary', className }) {
    const variants = {
        primary: 'bg-premium-accent/10 text-premium-accent border-premium-accent/20 shadow-[0_0_10px_rgba(0,240,255,0.2)]',
        secondary: 'bg-purple-500/10 text-purple-400 border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.2)]',
        success: 'bg-green-500/10 text-green-400 border-green-500/20 shadow-[0_0_10px_rgba(34,197,94,0.2)]',
        warning: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20 shadow-[0_0_10px_rgba(234,179,8,0.2)]',
        danger: 'bg-red-500/10 text-red-400 border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]',
    };

    return (
        <span className={twMerge(
            'px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider border backdrop-blur-md',
            variants[variant],
            className
        )}>
            {children}
        </span>
    );
}
