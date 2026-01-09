import { useState } from 'react';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { Award, ChevronDown } from 'lucide-react';

const TeamPerformancePage = () => {
    const [timePeriod, setTimePeriod] = useState<'Monthly' | 'Quarterly' | 'Yearly'>('Monthly');
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    const stats = [
        { label: 'Total Sales Revenue', value: '$2.4M', change: '+12%', isPositive: true },
        { label: 'Deals Closed', value: '45', change: '+5%', isPositive: true },
        { label: 'Conversion Rate', value: '24%', change: '+2.1%', isPositive: true },
        { label: 'Active Reps', value: '8', change: '0%', isPositive: false },
    ];

    const team = [
        { id: 1, name: 'John Doe', role: 'Senior Sales', deals: 12, revenue: '$850k', target: 95 },
        { id: 2, name: 'Sarah Miller', role: 'Sales Executive', deals: 10, revenue: '$620k', target: 88 },
        { id: 3, name: 'Mike Ross', role: 'Sales Associate', deals: 8, revenue: '$480k', target: 82 },
        { id: 4, name: 'Jessica Lee', role: 'Sales Executive', deals: 7, revenue: '$410k', target: 75 },
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Team Performance</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Analytics and sales representative metrics</p>
                </div>

                {/* Time Period Filter Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                        <span>{timePeriod}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg py-1 z-10">
                            {(['Monthly', 'Quarterly', 'Yearly'] as const).map((period) => (
                                <button
                                    key={period}
                                    onClick={() => {
                                        setTimePeriod(period);
                                        setIsDropdownOpen(false);
                                    }}
                                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${timePeriod === period
                                        ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium'
                                        : 'text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                                        }`}
                                >
                                    {period}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {/* Metric Cards - Clean and Professional */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx}>
                        <PremiumCard className="p-6">
                            <div className="flex items-start justify-between mb-3">
                                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">{stat.label}</p>
                                {stat.change !== '0%' && (
                                    <span className={`text-xs font-semibold px-2 py-1 rounded ${stat.isPositive
                                        ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400'
                                        : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                                        }`}>
                                        {stat.change}
                                    </span>
                                )}
                            </div>
                            <h3 className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</h3>
                        </PremiumCard>
                    </div>
                ))}
            </div>

            {/* Performance Details */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Top Performers Table */}
                <div className="lg:col-span-2">
                    <PremiumCard className="p-6">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6">Top Performers</h3>
                        <div className="space-y-5">
                            {team.map((member, idx) => (
                                <div key={member.id} className="space-y-3">
                                    <div className="flex items-center gap-4">
                                        <span className="text-sm font-bold text-slate-400 w-8">{String(idx + 1).padStart(2, '0')}</span>
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
                                            <span className="font-bold text-indigo-600 dark:text-indigo-400">
                                                {member.name.charAt(0)}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex justify-between items-baseline mb-1">
                                                <h4 className="font-semibold text-slate-900 dark:text-white truncate">{member.name}</h4>
                                                <span className="text-sm font-bold text-slate-900 dark:text-white ml-3">{member.revenue}</span>
                                            </div>
                                            <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                                                <span>{member.role}</span>
                                                <span>{member.deals} Deals Closed</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="ml-12">
                                        <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-1.5">
                                            <span>Progress to Target</span>
                                            <span className="font-semibold">{member.target}%</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all"
                                                style={{ width: `${member.target}%` }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </PremiumCard>
                </div>

                {/* Monthly Champion Card */}
                <div>
                    <PremiumCard className="h-full p-6">
                        <div className="flex flex-col h-full">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Monthly Champion</h3>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Top performer this month</p>
                                </div>
                                <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/20 rounded-full flex items-center justify-center">
                                    <Award className="w-6 h-6 text-amber-500" />
                                </div>
                            </div>

                            <div className="flex-1 flex flex-col justify-center py-2">
                                <div className="text-center mb-4">
                                    <div className="w-16 h-16 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center mx-auto mb-3">
                                        <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">JD</span>
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-0.5">John Doe</h4>
                                    <p className="text-xs text-slate-600 dark:text-slate-400">Senior Sales Representative</p>
                                </div>

                                <div className="space-y-2.5 mb-4">
                                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-100 dark:border-slate-800">
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Revenue</span>
                                        <span className="text-base font-bold text-slate-900 dark:text-white">$850k</span>
                                    </div>
                                    <div className="flex justify-between items-center pb-2.5 border-b border-slate-100 dark:border-slate-800">
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Deals Closed</span>
                                        <span className="text-base font-bold text-slate-900 dark:text-white">12</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-sm text-slate-600 dark:text-slate-400">Target Achievement</span>
                                        <span className="text-base font-bold text-green-600 dark:text-green-400">95%</span>
                                    </div>
                                </div>
                            </div>

                            <PremiumButton className="bg-indigo-600 hover:bg-indigo-700 text-white w-full font-semibold shadow-sm">
                                View Full Report
                            </PremiumButton>
                        </div>
                    </PremiumCard>
                </div>
            </div>
        </div>
    );
};

export default TeamPerformancePage;

