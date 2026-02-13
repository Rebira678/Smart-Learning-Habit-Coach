import { motion } from 'framer-motion';

const variants = {
    primary: 'bg-premium-accent text-premium-dark hover:bg-white hover:text-black shadow-lg shadow-premium-accent/20',
    secondary: 'bg-white/10 text-white hover:bg-white/20 border border-white/10',
    outline: 'border border-premium-accent text-premium-accent hover:bg-premium-accent/10',
    ghost: 'text-gray-400 hover:text-white',
};

const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-5 py-2.5 text-base',
    lg: 'px-8 py-3.5 text-lg font-semibold',
};

export default function Button({
    children,
    variant = 'primary',
    size = 'md',
    className = '',
    ...props
}) {
    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={`rounded-xl transition-all duration-300 font-medium ${variants[variant]} ${sizes[size]} ${className}`}
            {...props}
        >
            {children}
        </motion.button>
    );
}
