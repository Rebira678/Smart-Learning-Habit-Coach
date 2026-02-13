import { Link } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Divider from '../components/ui/Divider';
import { Mail, Lock, ArrowRight, Github } from 'lucide-react';

export default function Login() {
    return (
        <AuthLayout title="Welcome Back" subtitle="Sign in to continue your journey">
            <form className="space-y-4">
                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input placeholder="Email Address" type="email" className="pl-12" />
                </div>

                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input placeholder="Password" type="password" className="pl-12" />
                </div>

                <div className="flex justify-end">
                    <Link to="/forgot-password" class="text-xs text-premium-accent hover:text-white transition-colors">
                        Forgot Password?
                    </Link>
                </div>

                <Button className="w-full flex items-center justify-center gap-2 group">
                    Sign In <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
            </form>

            <Divider text="OR" />

            <div className="grid grid-cols-2 gap-3">
                <Button variant="secondary" size="sm">Google</Button>
                <Button variant="secondary" size="sm" className="flex items-center justify-center gap-2">
                    <Github size={16} /> GitHub
                </Button>
            </div>

            <p className="text-center text-sm text-gray-400 mt-8">
                Don't have an account?{' '}
                <Link to="/register" className="text-premium-accent hover:underline">
                    Create Account
                </Link>
            </p>
        </AuthLayout>
    );
}
