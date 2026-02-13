import { motion } from 'framer-motion';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

export default function Card({ children, className, hoverEffect = false, ...props }) {
    return (
        <motion.div
            whileHover={hoverEffect ? { y: -5, boxShadow: '0 10px 30px -10px rgba(0, 240, 255, 0.3)' } : {}}
            className={twMerge(
                'glass-panel rounded-2xl p-6 transition-all duration-300',
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
}
