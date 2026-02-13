import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import Input from '../../components/ui/Input';
import { FileText, Video, Link as LinkIcon, Download, Search, Filter } from 'lucide-react';

export default function ResourceLibrary() {
    const resources = [
        { id: 1, type: 'pdf', title: 'React Cheatsheet 2024', size: '2.4 MB', tag: 'Cheat Sheet' },
        { id: 2, type: 'video', title: 'Advanced Hooks Pattern', duration: '45 min', tag: 'Video' },
        { id: 3, type: 'link', title: 'Official React Documentation', url: 'react.dev', tag: 'External' },
        { id: 4, type: 'pdf', title: 'System Design Interview Guide', size: '5.1 MB', tag: 'E-Book' },
        { id: 5, type: 'video', title: 'Flexbox Froggy Walkthrough', duration: '12 min', tag: 'Tutorial' },
    ];

    const getIcon = (type) => {
        switch (type) {
            case 'pdf': return <FileText className="text-red-400" size={24} />;
            case 'video': return <Video className="text-blue-400" size={24} />;
            case 'link': return <LinkIcon className="text-green-400" size={24} />;
            default: return <FileText size={24} />;
        }
    };

    return (
        <MainLayout>
            <PageHeader title="Resource Library" description="Curated materials to support your learning journey." />

            <div className="flex flex-col md:flex-row gap-4 mb-8">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                    <Input placeholder="Search resources..." className="pl-10" />
                </div>
                <div className="flex gap-2 text-sm overflow-x-auto pb-2 md:pb-0">
                    {['All', 'PDFs', 'Videos', 'Links'].map((filter, i) => (
                        <button key={filter} className={`px-4 py-2 rounded-xl whitespace-nowrap transition-colors ${i === 0 ? 'bg-premium-accent text-black font-bold' : 'bg-white/5 text-gray-400 hover:text-white'}`}>
                            {filter}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {resources.map((res) => (
                    <Card key={res.id} hoverEffect className="group cursor-pointer">
                        <div className="flex items-start justify-between mb-4">
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                                {getIcon(res.type)}
                            </div>
                            <div className="p-2 text-gray-500 hover:text-premium-accent transition-colors">
                                <Download size={18} />
                            </div>
                        </div>

                        <h3 className="font-bold text-lg text-white mb-2 line-clamp-1 group-hover:text-premium-accent transition-colors">
                            {res.title}
                        </h3>

                        <div className="flex items-center justify-between">
                            <Badge variant="secondary" className="bg-white/5 border-white/10 text-gray-400">
                                {res.tag}
                            </Badge>
                            <span className="text-xs text-gray-500">
                                {res.size || res.duration || res.url}
                            </span>
                        </div>
                    </Card>
                ))}
            </div>
        </MainLayout>
    );
}
