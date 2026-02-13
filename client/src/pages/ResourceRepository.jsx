import { Search, Link, FileText, Video, Book, Download } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function ResourceRepository() {
    const resources = [
        { id: 1, title: 'React Documentation', type: 'doc', tag: 'Official', size: 'N/A' },
        { id: 2, title: 'Advanced Hooks Guide', type: 'pdf', tag: 'Cheatsheet', size: '2.5 MB' },
        { id: 3, title: 'State Management Course', type: 'video', tag: 'Tutorial', size: '45 mins' },
        { id: 4, title: 'Clean Code Principles', type: 'book', tag: 'E-Book', size: '15 MB' },
    ];

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Resource Library</h1>
                    <p className="text-gray-400">Curated materials for your learning journey.</p>
                </div>
                <div className="relative w-full md:w-96">
                    <Input placeholder="Search resources..." className="pl-10" />
                    <Search className="absolute left-3 top-3.5 text-gray-500" size={18} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {resources.map((res) => (
                    <Card key={res.id} hoverEffect className="group cursor-pointer">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 bg-white/5 rounded-xl group-hover:bg-premium-accent/20 transition-colors">
                                {res.type === 'doc' ? <FileText className="text-blue-400" /> :
                                    res.type === 'video' ? <Video className="text-red-400" /> :
                                        res.type === 'pdf' ? <Download className="text-green-400" /> :
                                            <Book className="text-yellow-400" />}
                            </div>
                            <span className="text-xs font-medium px-2 py-1 bg-white/10 rounded-lg">{res.tag}</span>
                        </div>

                        <h3 className="font-bold text-lg mb-1 group-hover:text-premium-accent transition-colors">{res.title}</h3>
                        <p className="text-sm text-gray-500 mb-4">{res.size}</p>

                        <Button variant="secondary" size="sm" className="w-full">
                            Access Resource
                        </Button>
                    </Card>
                ))}
            </div>
        </div>
    );
}
