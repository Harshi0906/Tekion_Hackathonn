import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Car, TrendingUp, LogOut, Mic, Bell, Store } from 'lucide-react';
import { useState, useEffect } from 'react';
import { notificationApi, Notification } from './services/notificationApi';
import { useDispatch } from 'react-redux';
import { logout } from '../auth/authSlice';

const SalesManagerLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [showNotifications, setShowNotifications] = useState(false);

    useEffect(() => {
        // Poll for notifications
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000); // 30s polling
        return () => clearInterval(interval);
    }, []);

    const fetchNotifications = async () => {
        try {
            const data = await notificationApi.getUserNotifications();
            setNotifications(data);
        } catch (error) {
            console.error("Failed to fetch notifications", error);
        }
    };

    const handleMarkAsRead = async (id: string) => {
        try {
            await notificationApi.markAsRead(id);
            setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
        } catch (error) {
            console.error("Failed to mark as read", error);
        }
    };

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    const navItems = [
        { to: '/sales-manager', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { to: '/sales-manager/voice-crm', icon: Mic, label: 'Voice CRM' },
        { to: '/sales-manager/leads', icon: Users, label: 'Leads' },
        { to: '/sales-manager/inventory', icon: Car, label: 'Inventory' },
        { to: '/sales-manager/dealerships', icon: Store, label: 'Dealerships' },
        { to: '/sales-manager/team', icon: TrendingUp, label: 'Team Performance' },
    ];

    return (
        <div className="flex h-screen bg-slate-50 font-sans">
            {/* Sidebar - Light Theme */}
            <aside className="w-64 bg-white border-r border-slate-200 flex flex-col fixed h-full z-20 shadow-sm transition-all duration-300">
                <div className="h-20 flex items-center px-6 border-b border-slate-200">
                    <div className="flex items-center gap-3 group">
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-violet-600 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                            <TrendingUp className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-slate-900 tracking-tight leading-none">
                                Auto<span className="text-indigo-600">CRM</span>
                            </span>
                            <span className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold mt-0.5">Sales Portal</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            end={item.end}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${isActive
                                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20 font-medium'
                                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-medium'
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    <item.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-slate-900'
                                        }`} />
                                    <span className="tracking-wide text-sm">{item.label}</span>
                                </>
                            )}
                        </NavLink>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-200">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 px-4 py-3.5 w-full rounded-xl text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors group"
                    >
                        <LogOut className="w-5 h-5 group-hover:text-red-600 transition-colors" />
                        <span className="font-medium tracking-wide text-sm">Sign Out</span>
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 overflow-y-auto p-8 bg-slate-50 relative">
                {/* Notification Bell (Absolute for now, could be in a header) */}
                <div className="absolute top-8 right-8 z-30">
                    <div className="relative">
                        <button
                            onClick={() => setShowNotifications(!showNotifications)}
                            className="p-2 bg-white rounded-full shadow-sm border border-slate-200 hover:bg-slate-50 transition-colors"
                        >
                            <Bell className="w-6 h-6 text-slate-600" />
                            {unreadCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center border-2 border-white">
                                    {unreadCount}
                                </span>
                            )}
                        </button>

                        {showNotifications && (
                            <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-100 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                                <div className="p-3 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
                                    <h3 className="font-bold text-slate-900 text-sm">Notifications</h3>
                                    <span className="text-xs text-slate-500">{unreadCount} unread</span>
                                </div>
                                <div className="max-h-96 overflow-y-auto">
                                    {notifications.length === 0 ? (
                                        <div className="p-6 text-center text-slate-500 text-sm">No notifications</div>
                                    ) : (
                                        notifications.map(n => (
                                            <div
                                                key={n.id}
                                                onClick={() => !n.read && handleMarkAsRead(n.id)}
                                                className={`p-4 border-b border-slate-50 hover:bg-slate-50 transition-colors cursor-pointer ${!n.read ? 'bg-indigo-50/50' : 'bg-white'}`}
                                            >
                                                <div className="flex justify-between items-start mb-1">
                                                    <h4 className={`text-sm ${!n.read ? 'font-bold text-indigo-900' : 'font-medium text-slate-900'}`}>{n.title}</h4>
                                                    {!n.read && <span className="w-2 h-2 bg-indigo-500 rounded-full"></span>}
                                                </div>
                                                <p className="text-xs text-slate-600 leading-relaxed mb-2">{n.message}</p>
                                                <span className="text-[10px] text-slate-400 font-medium">
                                                    {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </span>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto mt-6"> {/* Added margin-top to clear bell */}
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default SalesManagerLayout;
