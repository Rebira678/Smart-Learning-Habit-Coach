import Background3D from '../3d/Background3D';
import { motion } from 'framer-motion';

export default function AuthLayout({ children, title, subtitle }) {
    return (
        <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
            <Background3D />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <div className="glass-panel p-8 rounded-2xl border border-white/10 relative overflow-hidden">
                    {/* Decorative glow */}
                    <div className="absolute -top-20 -left-20 w-40 h-40 bg-premium-accent/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

                    <div className="text-center mb-8 relative z-10">
                        <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400 mb-2">
                            {title}
                        </h2>
                        <p className="text-gray-400">{subtitle}</p>
                    </div>

                    <div className="relative z-10">
                        {children}
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
