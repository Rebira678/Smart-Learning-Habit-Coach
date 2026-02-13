import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
// import Background3D from '../components/3d/Background3D';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // TODO: Implement actual login logic
        console.log('Logging in with:', email, password);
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
                            Welcome Back
                        </motion.h1>
                        <p className="text-gray-400">Continue your journey to mastery</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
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

                        <div className="flex justify-between items-center text-sm">
                            <label className="flex items-center text-gray-400 gap-2 cursor-pointer">
                                <input type="checkbox" className="rounded border-gray-600 bg-transparent" />
                                Remember me
                            </label>
                            <Link to="/forgot-password" className="text-premium-accent hover:underline">Forgot Password?</Link>
                        </div>

                        <Button type="submit" className="w-full shadow-lg shadow-premium-accent/20">
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-6 text-center text-sm text-gray-400">
                        Don't have an account?{' '}
                        <Link to="/register" className="text-premium-accent font-medium hover:underline">
                            Create Account
                        </Link>
                    </div>
                </Card>
            </div>
        </div>
    );
}
