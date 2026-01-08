import { LayoutDashboard, Users, UserCheck, Timer } from 'lucide-react'

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
    <div className="rounded-xl border bg-card p-6 shadow-sm">
        <div className="flex items-center justify-between pb-2">
            <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
            <Icon className="h-4 w-4 text-muted-foreground" />
        </div>
        <div className="flex items-center gap-2">
            <div className="text-2xl font-bold">{value}</div>
            <span className={`text-xs ${trend === 'up' ? 'text-green-500' : 'text-red-500'}`}>
                {change}
            </span>
        </div>
    </div>
)

const DashboardPage = () => {
    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
                <p className="text-muted-foreground">Overview of your dealership performance</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <StatCard
                    title="Total Leads"
                    value="128"
                    change="+12% from last month"
                    trend="up"
                    icon={Users}
                />
                <StatCard
                    title="Active Opportunities"
                    value="45"
                    change="+5% from last week"
                    trend="up"
                    icon={UserCheck}
                />
                <StatCard
                    title="Test Drives"
                    value="12"
                    change="-2% from yesterday"
                    trend="down"
                    icon={LayoutDashboard}
                />
                <StatCard
                    title="Avg Response Time"
                    value="1.2 hr"
                    change="+8% improvement"
                    trend="up"
                    icon={Timer}
                />
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 rounded-xl border bg-card p-6 shadow-sm">
                    <h3 className="mb-4 text-lg font-medium">Lead Funnel</h3>
                    <div className="flex h-[300px] items-end justify-between gap-2 px-4">
                        {/* Mock Chart Bars */}
                        {[65, 45, 30, 20, 10].map((h, i) => (
                            <div key={i} className="flex w-full flex-col items-center gap-2">
                                <div
                                    className="w-full rounded-t-md bg-primary/20 transition-all hover:bg-primary/40"
                                    style={{ height: `${h}%` }}
                                ></div>
                                <span className="text-xs text-muted-foreground">Stage {i + 1}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="col-span-3 rounded-xl border bg-card p-6 shadow-sm">
                    <h3 className="mb-4 text-lg font-medium">Recent Activities</h3>
                    <div className="space-y-4">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className="h-9 w-9 rounded-full bg-muted/50" />
                                <div className="grid gap-1">
                                    <p className="text-sm font-medium leading-none">New Lead Created</p>
                                    <p className="text-xs text-muted-foreground">John Doe interested in Model Y</p>
                                </div>
                                <div className="ml-auto text-xs text-muted-foreground">2m ago</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default DashboardPage
