import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User } from 'lucide-react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

export default function HabitCoach() {
    const [messages, setMessages] = useState([
        { id: 1, sender: 'ai', text: 'Hello! I am your AI Habit Coach. How can I help you build better habits today?' }
    ]);
    const [input, setInput] = useState('');

    const handleSend = (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const newMsg = { id: Date.now(), sender: 'user', text: input };
        setMessages(prev => [...prev, newMsg]);
        setInput('');

        // Simulate AI response
        setTimeout(() => {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                sender: 'ai',
                text: "That's a great goal! Consistency is key. Try starting with just 5 minutes a day to build the momentum."
            }]);
        }, 1000);
    };

    return (
        <div className="min-h-screen pt-24 px-4 md:px-8 pb-12 flex flex-col">
            <h1 className="text-3xl font-bold mb-6">AI Habit Coach</h1>

            <Card className="flex-1 flex flex-col h-[600px] max-w-4xl mx-auto w-full">
                <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex items-start gap-3 max-w-[80%] ${msg.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.sender === 'ai' ? 'bg-premium-accent text-black' : 'bg-white/20'}`}>
                                    {msg.sender === 'ai' ? <Bot size={18} /> : <User size={18} />}
                                </div>
                                <div className={`p-3 rounded-2xl ${msg.sender === 'ai' ? 'bg-white/10 text-white rounded-tl-none' : 'bg-premium-accent text-black rounded-tr-none'}`}>
                                    {msg.text}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <form onSubmit={handleSend} className="p-4 border-t border-white/10 flex gap-4">
                    <Input
                        className="flex-1"
                        placeholder="Ask for advice..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                    />
                    <Button type="submit" className="px-4">
                        <Send size={20} />
                    </Button>
                </form>
            </Card>
        </div>
    );
}
