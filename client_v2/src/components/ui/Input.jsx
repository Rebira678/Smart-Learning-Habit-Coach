import { twMerge } from 'tailwind-merge';

export default function Input({ label, className, ...props }) {
    return (
        <div className="w-full">
            {label && <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>}
            <input
                className={twMerge(
                    'w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-premium-accent focus:ring-1 focus:ring-premium-accent transition-all duration-300',
                    className
                )}
                {...props}
            />
        </div>
    );
}
