import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
// import Background3D from '../components/3d/Background3D';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleRegister = (e) => {
        e.preventDefault();
        // TODO: Implement registration logic
        console.log('Registering:', name, email, password);
        navigate('/habit-dashboard');
    };

    return (
        <div className="min-h-screen flex items-center justify-center relative overflow-hidden">
            {/* <Background3D /> */}

            <div className="container mx-auto px-4 z-10 flex justify-center">
                <Card className="w-full max-w-md backdrop-blur-xl bg-black/30 border-white/10">
                    <div className="text-center mb-8">
                        <motion.h1
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent mb-2"
                        >
                            Start Your Journey
                        </motion.h1>
                        <p className="text-gray-400">Create an account to track habits & learn</p>
                    </div>

                    <form onSubmit={handleRegister} className="space-y-5">
                        <Input
                            label="Full Name"
                            type="text"
                            placeholder="John Doe"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <Input
                            label="Password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />

                        <Button type="submit" variant="primary" className="w-full mt-4">
                            Get Started
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-400">
                        Already have an account?{' '}
                        <Link to="/login" className="text-premium-accent font-medium hover:underline">
                            Sign In
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
}
