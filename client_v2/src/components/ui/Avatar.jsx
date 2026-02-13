import { User } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

export default function Avatar({ src, alt, size = 'md', status, className }) {
    const sizes = {
        sm: 'w-8 h-8',
        md: 'w-10 h-10',
        lg: 'w-16 h-16',
        xl: 'w-24 h-24',
    };

    const statusColors = {
        online: 'bg-green-500',
        busy: 'bg-red-500',
        away: 'bg-yellow-500',
        offline: 'bg-gray-500',
    };

    return (
        <div className={twMerge('relative inline-block', className)}>
            <div className={twMerge(
                'rounded-full overflow-hidden bg-white/10 flex items-center justify-center border border-white/10',
                sizes[size]
            )}>
                {src ? (
                    <img src={src} alt={alt} className="w-full h-full object-cover" />
                ) : (
                    <User className="text-gray-400 w-1/2 h-1/2" />
                )}
            </div>
            {status && (
                <span className={twMerge(
                    'absolute bottom-0 right-0 block rounded-full ring-2 ring-black',
                    size === 'sm' ? 'w-2 h-2' : 'w-3 h-3',
                    statusColors[status]
                )} />
            )}
        </div>
    );
}
