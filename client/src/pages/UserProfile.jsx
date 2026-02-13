import { useState } from 'react';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import Background3D from '../components/3d/Background3D'; // Or a layout wrapper

export default function UserProfile() {
    const [user, setUser] = useState({
        name: 'John Doe',
        email: 'john@example.com',
        bio: 'Learning enthusiast and habit builder.',
        theme: 'dark',
    });

    const handleSave = () => {
        alert('Profile saved!');
    };

    return (
        <div className="min-h-screen p-8 relative">
            {/* Ideally this would be wrapped in a Layout component that includes nav */}
            <div className="fixed inset-0 -z-10 bg-premium-dark" />

            <div className="max-w-4xl mx-auto space-y-8">
                <header className="mb-8">
                    <h1 className="text-4xl font-bold bg-gradient-to-r from-premium-accent to-white bg-clip-text text-transparent">
                        Profile Settings
                    </h1>
                    <p className="text-gray-400 mt-2">Manage your account and preferences</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Sidebar / Quick Stats */}
                    <div className="space-y-6">
                        <Card className="text-center">
                            <div className="w-24 h-24 bg-gradient-to-tr from-premium-accent to-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-black border-4 border-black">
                                JD
                            </div>
                            <h2 className="text-xl font-bold text-white">{user.name}</h2>
                            <p className="text-premium-accent text-sm">Pro Member</p>
                        </Card>

                        <Card title="Quick Stats">
                            <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Habits Tracked</span>
                                    <span className="font-bold">12</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Learning Paths</span>
                                    <span className="font-bold">3</span>
                                </div>
                            </div>
                        </Card>
                    </div>

                    {/* Main Edit Form */}
                    <div className="md:col-span-2 space-y-6">
                        <Card>
                            <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Personal Info</h3>
                            <div className="space-y-4">
                                <Input
                                    label="Display Name"
                                    value={user.name}
                                    onChange={(e) => setUser({ ...user, name: e.target.value })}
                                />
                                <Input
                                    label="Email"
                                    value={user.email}
                                    disabled
                                    className="opacity-50"
                                />
                                <div className="flex flex-col gap-2">
                                    <label className="text-sm text-gray-400 font-medium ml-1">Bio</label>
                                    <textarea
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-premium-accent/50 transition-all duration-300 min-h-[100px]"
                                        value={user.bio}
                                        onChange={(e) => setUser({ ...user, bio: e.target.value })}
                                    />
                                </div>
                            </div>
                        </Card>

                        <Card>
                            <h3 className="text-xl font-bold mb-6 border-b border-white/10 pb-4">Preferences</h3>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-300">Dark Mode</span>
                                <div className="px-3 py-1 bg-premium-accent/20 text-premium-accent rounded-lg text-sm font-medium">Auto</div>
                            </div>
                        </Card>

                        <div className="flex justify-end gap-4">
                            <Button variant="ghost">Cancel</Button>
                            <Button onClick={handleSave}>Save Changes</Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
