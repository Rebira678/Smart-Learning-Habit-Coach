import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import StatsCard from '../../components/ui/StatsCard';
import Card from '../../components/ui/Card';
import { TrendingUp, Activity, BarChart2, PieChart } from 'lucide-react';

export default function HabitAnalytics() {
    return (
        <MainLayout>
            <PageHeader title="Analytics" description="Deep dive into your performance metrics." />

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatsCard title="Completion Rate" value="92%" icon={Activity} trend={8} />
                <StatsCard title="Best Streak" value="45 Days" icon={TrendingUp} />
                <StatsCard title="Total Reps" value="1,240" icon={BarChart2} trend={12} />
                <StatsCard title="Perfect Days" value="18" icon={PieChart} trend={-2} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="h-80 flex items-center justify-center border-dashed border-2 border-white/10">
                    <p className="text-gray-500">Weekly Activity Chart Placeholder</p>
                </Card>
                <Card className="h-80 flex items-center justify-center border-dashed border-2 border-white/10">
                    <p className="text-gray-500">Category Breakdown Chart Placeholder</p>
                </Card>
            </div>
        </MainLayout>
    );
}
