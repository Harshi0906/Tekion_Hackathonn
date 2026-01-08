import { Outlet, Link, useLocation } from 'react-router-dom';
import { Heart, Car } from 'lucide-react';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';

const CustomerLayout = () => {
    const location = useLocation();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

    const navItems = [
        { path: '/customer-portal', label: 'Browse Cars', icon: Car },
        { path: '/customer-portal/wishlist', label: 'Wishlist', icon: Heart },
    ];

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white pb-20 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
                <div className="absolute top-[10%] right-[10%] w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[120px]" />
                <div className="absolute bottom-[10%] left-[10%] w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px]" />
            </div>

            <nav className="sticky top-0 z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="w-8 h-8 bg-gradient-to-tr from-indigo-600 to-violet-600 rounded-lg flex items-center justify-center text-white">
                                <Car className="w-5 h-5" />
                            </div>
                            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
                                Teko<span className="font-light">Auto</span>
                            </span>
                        </Link>
                        <div className="flex space-x-2">
                            {navItems.map((item) => {
                                const isActive = location.pathname === item.path || (item.path !== '/customer-portal' && location.pathname.startsWith(item.path));
                                return (
                                    <Link
                                        key={item.path}
                                        to={item.path}
                                        className={`relative px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${isActive
                                            ? 'text-white bg-slate-900 dark:bg-white dark:text-slate-900 shadow-lg shadow-slate-200 dark:shadow-none'
                                            : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                            }`}
                                    >
                                        <div className="flex items-center space-x-2">
                                            <item.icon className={`h-4 w-4 ${item.label === 'Wishlist' && isActive ? 'fill-current' : ''}`} />
                                            <span>{item.label}</span>
                                            {item.label === 'Wishlist' && wishlistItems.length > 0 && (
                                                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                                                    {wishlistItems.length}
                                                </span>
                                            )}
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </nav>

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative z-10">
                <Outlet />
            </main>
        </div>
    );
};

export default CustomerLayout;
