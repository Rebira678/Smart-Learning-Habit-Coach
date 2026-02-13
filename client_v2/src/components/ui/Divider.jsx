import { twMerge } from 'tailwind-merge';

export default function Divider({ text, className }) {
    if (text) {
        return (
            <div className={twMerge("relative flex items-center w-full my-4", className)}>
                <div className="flex-grow border-t border-white/10"></div>
                <span className="flex-shrink-0 mx-4 text-gray-500 text-sm font-medium">{text}</span>
                <div className="flex-grow border-t border-white/10"></div>
            </div>
        );
    }
    return <hr className={twMerge("border-white/10 my-4", className)} />;
}
