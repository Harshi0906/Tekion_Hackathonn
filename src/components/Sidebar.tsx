import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Users, UserCircle, Workflow, Wrench, Settings, LogOut } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'

const Sidebar = () => {
    const dispatch = useDispatch()

    const navItems = [
        { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { to: '/leads', icon: Users, label: 'Leads' },
        { to: '/sales', icon: Workflow, label: 'Sales Pipeline' },
        { to: '/service', icon: Wrench, label: 'Service' },
        { to: '/settings', icon: Settings, label: 'Settings' },
    ]

    return (
        <aside className="fixed left-0 top-0 z-40 h-screen w-64 border-r bg-background">
            <div className="flex h-16 items-center border-b px-6">
                <h1 className="text-xl font-bold text-primary">AutoCRM</h1>
            </div>

            <div className="flex h-[calc(100vh-4rem)] flex-col justify-between p-4">
                <nav className="space-y-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.to}
                            to={item.to}
                            className={({ isActive }) =>
                                `flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors ${isActive
                                    ? 'bg-primary text-primary-foreground'
                                    : 'text-muted-foreground hover:bg-accent hover:text-accent-foreground'
                                }`
                            }
                        >
                            <item.icon className="h-4 w-4" />
                            {item.label}
                        </NavLink>
                    ))}
                </nav>

                <div className="border-t pt-4">
                    <button
                        onClick={() => dispatch(logout())}
                        className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10"
                    >
                        <LogOut className="h-4 w-4" />
                        Logout
                    </button>
                </div>
            </div>
        </aside>
    )
}

export default Sidebar
