import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { PremiumCard } from '../../../../components/ui/PremiumCard';
import { TrendingUp, ArrowUp, Calendar } from 'lucide-react';

const data = [
    { name: 'SEP', spent: 30000 },
    { name: 'OCT', spent: 45000 },
    { name: 'NOV', spent: 42000 },
    { name: 'DEC', spent: 58000 },
    { name: 'JAN', spent: 49000 },
    { name: 'FEB', spent: 65000 },
];

const TotalSpent = () => {
    return (
        <PremiumCard className="h-full min-h-[300px]">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg inline-block mb-2">
                        <Calendar className="w-5 h-5 text-slate-500" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">$37.5K</h2>
                    <p className="text-sm text-slate-500 flex items-center gap-1">
                        Total Spent
                        <span className="text-green-500 font-bold flex items-center text-xs">
                            <ArrowUp className="w-3 h-3" /> +2.45%
                        </span>
                    </p>
                </div>
                <div className="p-2 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
                    <TrendingUp className="w-5 h-5 text-indigo-500" />
                </div>
            </div>

            <div className="h-[220px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data}>
                        <defs>
                            <linearGradient id="colorSpent" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500, fontFamily: 'Plus Jakarta Sans' }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500, fontFamily: 'Plus Jakarta Sans' }}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.1)', padding: '12px', fontFamily: 'Plus Jakarta Sans' }}
                        />
                        <Area type="monotone" dataKey="spent" stroke="#4f46e5" strokeWidth={4} fillOpacity={1} fill="url(#colorSpent)" />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </PremiumCard>
    );
};

export default TotalSpent;
