import { Search, Bell } from 'lucide-react';
import Input from '../ui/Input';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

export default function DashboardTopBar() {
    return (
        <header className="sticky top-0 z-30 flex items-center justify-between p-4 bg-black/40 backdrop-blur-xl border-b border-white/10">
            <div className="flex-1 max-w-md">
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <Input
                        placeholder="Search habits, lessons..."
                        className="pl-10 py-2 bg-white/5 border-transparent focus:bg-white/10"
                    />
                </div>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="relative">
                    <Bell size={20} />
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                </Button>

                <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-bold text-white">Rebira Adugna</p>
                        <p className="text-xs text-premium-accent">Premium Member</p>
                    </div>
                    <Avatar size="md" status="online" />
                </div>
            </div>
        </header>
    );
}
