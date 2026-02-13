import { motion } from 'framer-motion';

export default function Card({ children, className = '', hoverEffect = false, ...props }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={hoverEffect ? { y: -5, boxShadow: "0 20px 40px -10px rgba(0, 240, 255, 0.1)" } : {}}
            className={`glass-panel p-6 rounded-2xl ${className}`}
            {...props}
        >
            {children}
        </motion.div>
    );
}
