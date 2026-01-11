import { Outlet, Link, useLocation } from 'react-router-dom';
import { Heart, Car, User, LogOut, ChevronDown, Calendar, Gauge, MapPin } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../store';
import { useState, useRef, useEffect } from 'react';
import { logout } from '../../features/auth/authSlice';
import { motion, AnimatePresence } from 'framer-motion';
import Chatbot from './components/Chatbot';

const CustomerLayout = () => {
    const location = useLocation();
    const dispatch = useDispatch();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.items);
    const bookings = useSelector((state: RootState) => state.bookings?.items || []);
    const user = useSelector((state: RootState) => state.auth.user);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const navItems = [
        { path: '/customer-portal', label: 'Home', icon: Car },
        { path: '/customer-portal/dealerships', label: 'Dealerships', icon: MapPin },
        { path: '/customer-portal/wishlist', label: 'Wishlist', icon: Heart, count: wishlistItems.length },
        { path: '/customer-portal/my-vehicles', label: 'My Bookings', icon: Calendar, count: bookings.length },
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
            </div>

            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <Link to="/" className="flex items-center gap-2 group">
                            <img src="/logo.png" alt="TEKO Logo" className="w-8 h-8 object-contain" />
                            <span className="text-xl font-bold tracking-wide text-slate-900">
                                TEKO<span className="font-normal opacity-80">AUTO</span>
                            </span>
                        </Link>

                        <div className="flex items-center space-x-4">
                            <div className="flex space-x-2">
                                {navItems.map((item) => {
                                    const isActive = location.pathname === item.path || (item.path !== '/customer-portal' && location.pathname.startsWith(item.path));
                                    return (
                                        <Link
                                            key={item.path}
                                            to={item.path}
                                            className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                                                ? 'text-white bg-slate-900 shadow-lg shadow-slate-200'
                                                : 'text-slate-600 hover:bg-slate-100'
                                                }`}
                                        >
                                            <div className="flex items-center space-x-2">
                                                <item.icon className={`h-4 w-4 ${isActive ? 'fill-current' : ''}`} />
                                                <span>{item.label}</span>
                                                {item.count !== undefined && item.count > 0 && (
                                                    <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                                                        {item.count}
                                                    </span>
                                                )}
                                            </div>
                                        </Link>
                                    )
                                })}
                            </div>

                            {/* Profile Dropdown */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                                    className="flex items-center gap-2 pl-4 border-l border-slate-200 outline-none"
                                >
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-violet-500 p-[2px]">
                                        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                                            <User className="w-4 h-4 text-indigo-500" />
                                        </div>
                                    </div>
                                    <ChevronDown className={`w-4 h-4 text-slate-500 transition-transform duration-200 ${isProfileOpen ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                    {isProfileOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                            animate={{ opacity: 1, y: 0, scale: 1 }}
                                            exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 overflow-hidden"
                                        >
                                            <div className="px-3 py-2 border-b border-slate-100 mb-1">
                                                <p className="text-sm font-semibold text-slate-900">{user?.username || 'Customer Account'}</p>
                                                <p className="text-xs text-slate-500 truncate">{user?.email || 'customer@example.com'}</p>
                                            </div>

                                            <Link
                                                to="/customer-portal/profile"
                                                onClick={() => setIsProfileOpen(false)}
                                                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                                            >
                                                <User className="w-4 h-4" />
                                                My Profile
                                            </Link>

                                            <Link
                                                to="/customer-portal/my-vehicles"
                                                onClick={() => setIsProfileOpen(false)}
                                                className="flex items-center gap-3 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 rounded-xl transition-colors"
                                            >
                                                <Gauge className="w-4 h-4" />
                                                Check your car
                                            </Link>

                                            <button
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-xl transition-colors mt-1"
                                            >
                                                <LogOut className="w-4 h-4" />
                                                Logout
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                <Outlet />
            </main>

            <Chatbot />
        </div>
    );
};

export default CustomerLayout;
