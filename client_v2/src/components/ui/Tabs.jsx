import { motion } from 'framer-motion';

export default function Tabs({ tabs, activeTab, onChange, className }) {
    return (
        <div className={`flex gap-2 p-1 bg-white/5 rounded-xl ${className}`}>
            {tabs.map((tab) => (
                <button
                    key={tab.id}
                    onClick={() => onChange(tab.id)}
                    className="relative px-4 py-2 text-sm font-medium rounded-lg transition-colors focus:outline-none"
                >
                    {activeTab === tab.id && (
                        <motion.div
                            layoutId="activeTab"
                            className="absolute inset-0 bg-premium-accent/10 border border-premium-accent/20 rounded-lg shadow-[0_0_10px_rgba(0,240,255,0.1)]"
                            transition={{ type: 'spring', duration: 0.5 }}
                        />
                    )}
                    <span className={`relative z-10 ${activeTab === tab.id ? 'text-premium-accent' : 'text-gray-400 hover:text-white'}`}>
                        {tab.label}
                    </span>
                </button>
            ))}
        </div>
    );
}
