import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { Mail, Lock, Car } from 'lucide-react';
import { login } from './authSlice';
import { PremiumButton } from '../../components/ui/PremiumButton';

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const images = [
        "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1600",
        "https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80&w=1600"
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % images.length);
        }, 6000);
        return () => clearInterval(timer);
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        setTimeout(() => {
            // Mock routing logic based on email
            const role = email.toLowerCase().includes('manager') ? 'sales' : 'customer';

            dispatch(login({
                id: '1',
                name: role === 'sales' ? 'Alex Manager' : 'John Customer',
                email,
                role
            }));

            if (role === 'sales') {
                navigate('/sales-manager');
            } else {
                navigate('/customer-portal');
            }
            setIsLoading(false);
        }, 1000);
    };

    const handleGoogleLogin = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                setIsLoading(true);
                const userInfo = await axios.get(
                    'https://www.googleapis.com/oauth2/v3/userinfo',
                    { headers: { Authorization: `Bearer ${tokenResponse.access_token}` } }
                );

                dispatch(login({
                    id: userInfo.data.sub,
                    name: userInfo.data.name,
                    email: userInfo.data.email,
                    role: 'customer' // Default role for Google Sign Up
                }));

                navigate('/customer-portal');
            } catch (error) {
                console.error('Google Sign In Failed', error);
            } finally {
                setIsLoading(false);
            }
        },
        onError: () => console.log('Google Sign In Failed'),
    });

    return (
        <div className="flex h-screen w-full overflow-hidden bg-slate-950">
            {/* Left Side - Cinematic Car Animation */}
            <div className="hidden lg:flex w-7/12 relative overflow-hidden bg-black">
                <AnimatePresence mode='wait'>
                    <motion.div
                        key={currentImageIndex}
                        className="absolute inset-0"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }} // Ken Burns effect (Zoom Out)
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-transparent z-10" />
                        <img
                            src={images[currentImageIndex]}
                            alt="Luxury Car"
                            className="w-full h-full object-cover opacity-80"
                        />
                    </motion.div>
                </AnimatePresence>

                <div className="relative z-20 flex flex-col justify-end p-16 h-full w-full">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-white/10 backdrop-blur-md rounded-xl border border-white/20">
                                <Car className="w-8 h-8 text-white" />
                            </div>
                            <span className="text-3xl font-bold text-white tracking-tight">Teko<span className="font-light text-indigo-400">Auto</span></span>
                        </div>
                        <h1 className="text-5xl font-bold text-white mb-6 leading-tight">
                            Experience the Future <br /> of <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Automotive Excellence</span>
                        </h1>
                        <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
                            Seamlessly connect with your dream vehicle. Unmatched service, cutting-edge technology, and a premium buying experience.
                        </p>

                        {/* Progress Indicators */}
                        <div className="flex gap-4 items-center pt-12">
                            {images.map((_, idx) => (
                                <div key={idx} className="relative h-1 w-16 bg-white/10 rounded-full overflow-hidden">
                                    {idx === currentImageIndex && (
                                        <motion.div
                                            className="absolute inset-0 bg-white"
                                            layoutId="progress"
                                            initial={{ x: '-100%' }}
                                            animate={{ x: '0%' }}
                                            transition={{ duration: 6, ease: "linear" }}
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Professional Form */}
            <div className="w-full lg:w-5/12 flex items-center justify-center p-8 bg-white dark:bg-slate-950 relative">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h2>
                        <p className="text-slate-500 dark:text-slate-400">Please sign in to your account.</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Email Address</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Mail className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                    </div>
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                        placeholder="name@company.com"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">Password</label>
                                <div className="relative group">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Lock className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
                                    </div>
                                    <input
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="block w-full pl-10 pr-3 py-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all font-medium"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <label className="flex items-center cursor-pointer group">
                                <input
                                    id="remember-me"
                                    name="remember-me"
                                    type="checkbox"
                                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-slate-300 rounded transition-all"
                                />
                                <span className="ml-2 text-sm text-slate-600 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">Remember me</span>
                            </label>

                            <a href="#" className="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition-colors">
                                Forgot password?
                            </a>
                        </div>

                        <PremiumButton
                            type="submit"
                            disabled={isLoading}
                            className="w-full py-4 bg-slate-900 hover:bg-black text-white rounded-xl shadow-lg hover:shadow-xl transition-all"
                        >
                            {isLoading ? "Authenticating..." : "Sign In"}
                        </PremiumButton>
                    </form>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
                        </div>
                        <div className="relative flex justify-center text-sm">
                            <span className="px-4 bg-white dark:bg-slate-950 text-slate-500">
                                Or continue with
                            </span>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                        <button type="button" onClick={() => handleGoogleLogin()} className="flex items-center justify-center px-4 py-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group">
                            <svg className="h-5 w-5 mr-3 group-hover:text-indigo-500 transition-colors" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12.545,10.239v3.821h5.445c-0.712,2.315-2.647,3.972-5.445,3.972c-3.332,0-6.033-2.701-6.033-6.032s2.701-6.032,6.033-6.032c1.498,0,2.866,0.549,3.921,1.453l2.814-2.814C17.503,2.988,15.139,2,12.545,2C7.021,2,2.543,6.477,2.543,12s4.478,10,10.002,10c8.396,0,10.249-7.85,9.426-11.748L12.545,10.239z" />
                            </svg>
                            <span className="font-medium">Sign in with Google</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default LoginPage
