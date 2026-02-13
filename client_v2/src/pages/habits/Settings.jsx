import MainLayout from '../../components/layout/MainLayout';
import PageHeader from '../../components/ui/PageHeader';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Avatar from '../../components/ui/Avatar';
import Tabs from '../../components/ui/Tabs';
import { User, Bell, Shield, Smartphone } from 'lucide-react';
import { useState } from 'react';

export default function Settings() {
    const [activeTab, setActiveTab] = useState('profile');

    return (
        <MainLayout>
            <PageHeader title="Account Settings" description="Manage your profile and preferences." />

            <div className="flex flex-col lg:flex-row gap-8">
                <Card className="w-full lg:w-64 h-fit p-4 space-y-2">
                    {[
                        { id: 'profile', label: 'Profile', icon: User },
                        { id: 'notifications', label: 'Notifications', icon: Bell },
                        { id: 'security', label: 'Security', icon: Shield },
                        { id: 'devices', label: 'Devices', icon: Smartphone },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${activeTab === tab.id ? 'bg-premium-accent/10 text-premium-accent' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}
                        >
                            <tab.icon size={18} />
                            <span className="font-medium">{tab.label}</span>
                        </button>
                    ))}
                </Card>

                <div className="flex-1">
                    <Card className="p-8">
                        <h2 className="text-xl font-bold text-white mb-6">Profile Details</h2>
                        <div className="flex items-center gap-6 mb-8">
                            <Avatar size="xl" />
                            <div>
                                <Button variant="secondary" size="sm" className="mb-2">Change Avatar</Button>
                                <p className="text-xs text-gray-500">JPG, GIF or PNG. Max size 800K</p>
                            </div>
                        </div>

                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <Input label="First Name" defaultValue="Rebira" />
                                <Input label="Last Name" defaultValue="Adugna" />
                            </div>
                            <Input label="Email Address" defaultValue="rebira@example.com" type="email" />
                            <Input label="Bio" placeholder="Tell us about yourself..." />

                            <div className="flex justify-end pt-4">
                                <Button>Save Changes</Button>
                            </div>
                        </form>
                    </Card>
                </div>
            </div>
        </MainLayout>
    );
}
