import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, Car, TrendingUp, LogOut, Mic } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { logout } from '../auth/authSlice';

const SalesManagerLayout = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };

    const navItems = [
        { to: '/sales-manager', icon: LayoutDashboard, label: 'Dashboard', end: true },
        { to: '/sales-manager/voice-crm', icon: Mic, label: 'Voice CRM' },
        { to: '/sales-manager/leads', icon: Users, label: 'Leads' },
        { to: '/sales-manager/inventory', icon: Car, label: 'Inventory' },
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
            <main className="flex-1 ml-64 overflow-y-auto p-8 bg-slate-50">
                <div className="max-w-7xl mx-auto">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default SalesManagerLayout;
