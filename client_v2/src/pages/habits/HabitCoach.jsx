import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import { Send, Bot } from 'lucide-react';

export default function HabitCoach() {
    return (
        <MainLayout>
            <PageHeader title="AI Coach" description="Get personalized advice and motivation from your AI assistant." />

            <Card className="flex flex-col h-[600px] p-0 overflow-hidden">
                {/* Chat Area */}
                <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-black/20">
                    <div className="flex gap-4">
                        <div className="w-10 h-10 rounded-full bg-premium-accent flex items-center justify-center flex-shrink-0">
                            <Bot className="text-black" />
                        </div>
                        <div className="bg-white/10 p-4 rounded-2xl rounded-tl-none max-w-[80%]">
                            <p className="text-white">Hello Rebira! I noticed you missed your reading habit yesterday. How can I help you get back on track today?</p>
                        </div>
                    </div>

                    <div className="flex gap-4 flex-row-reverse">
                        <Avatar size="md" />
                        <div className="bg-premium-accent/10 border border-premium-accent/20 p-4 rounded-2xl rounded-tr-none max-w-[80%]">
                            <p className="text-white">I was just too tired after work. Do you have any tips for low-energy days?</p>
                        </div>
                    </div>
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white/5 border-t border-white/10 flex gap-4">
                    <Input placeholder="Type your message..." className="bg-black/50 border-white/10" />
                    <Button className="w-12 h-12 flex items-center justify-center rounded-xl px-0">
                        <Send size={20} />
                    </Button>
                </div>
            </Card>
        </MainLayout>
    );
}
