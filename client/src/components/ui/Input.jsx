export default function Input({ label, error, className = '', ...props }) {
    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && <label className="text-sm text-gray-400 font-medium ml-1">{label}</label>}
            <input
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-premium-accent/50 focus:ring-1 focus:ring-premium-accent/50 transition-all duration-300"
                {...props}
            />
            {error && <span className="text-red-400 text-xs ml-1">{error}</span>}
        </div>
    );
}
