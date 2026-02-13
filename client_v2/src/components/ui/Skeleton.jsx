import { twMerge } from 'tailwind-merge';

export default function Skeleton({ className, ...props }) {
    return (
        <div
            className={twMerge("animate-pulse bg-white/10 rounded-lg", className)}
            {...props}
        />
    );
}
