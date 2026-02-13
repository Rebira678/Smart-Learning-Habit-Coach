import { Link } from 'react-router-dom';
import AuthLayout from '../components/layout/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import Divider from '../components/ui/Divider';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function Register() {
    return (
        <AuthLayout title="Create Account" subtitle="Start your transformation today">
            <form className="space-y-4">
                <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input placeholder="Full Name" type="text" className="pl-12" />
                </div>

                <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input placeholder="Email Address" type="email" className="pl-12" />
                </div>

                <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
                    <Input placeholder="Password" type="password" className="pl-12" />
                </div>

                <Button className="w-full flex items-center justify-center gap-2 group">
                    Get Started <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Button>
            </form>

            <Divider text="OR" />

            <Button variant="secondary" className="w-full">
                Continue with Google
            </Button>

            <p className="text-center text-sm text-gray-400 mt-8">
                Already have an account?{' '}
                <Link to="/login" className="text-premium-accent hover:underline">
                    Sign In
                </Link>
            </p>
        </AuthLayout>
    );
}
