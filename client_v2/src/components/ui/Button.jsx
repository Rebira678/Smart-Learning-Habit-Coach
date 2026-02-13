import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

export default function Button({ children, variant = 'primary', size = 'md', className, ...props }) {
    const baseStyles = 'rounded-xl font-bold transition-all duration-300 flex items-center justify-center';

    const variants = {
        primary: 'bg-premium-accent text-black hover:bg-white hover:shadow-[0_0_20px_rgba(0,240,255,0.5)]',
        secondary: 'bg-white/10 text-white border border-white/20 hover:bg-white/20 backdrop-blur-md',
        ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5',
        danger: 'bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/40',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-6 py-3',
        lg: 'px-8 py-4 text-lg',
    };

    return (
        <motion.button
            whileTap={{ scale: 0.95 }}
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </motion.button>
    );
}
