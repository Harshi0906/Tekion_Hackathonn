import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { PremiumCard } from '../../../../components/ui/PremiumCard';
import { ArrowUp } from 'lucide-react';

const data = [
    { name: '00', visitors: 20 },
    { name: '04', visitors: 30 },
    { name: '08', visitors: 40 },
    { name: '12', visitors: 80 }, // Peak
    { name: '14', visitors: 60 },
    { name: '16', visitors: 50 },
    { name: '18', visitors: 40 },
];

const DailyTraffic = () => {
    return (
        <PremiumCard className="h-full min-h-[300px]">
            <div className="flex justify-between items-start mb-6">
                <div>
                    <p className="text-sm text-slate-500">Daily Traffic</p>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        2.579
                        <span className="text-xs text-slate-500 font-normal">Visitors</span>
                    </h3>
                </div>
                <div className="flex items-center text-green-500 font-bold text-sm">
                    <ArrowUp className="w-4 h-4 mr-1" /> +2.45%
                </div>
            </div>
            <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={data}>
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#94a3b8', fontSize: 12, fontWeight: 500, fontFamily: 'Plus Jakarta Sans' }}
                            dy={10}
                        />
                        <Tooltip
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.1)', padding: '12px', fontFamily: 'Plus Jakarta Sans' }}
                            cursor={{ fill: '#f8fafc', radius: 4 }}
                        />
                        <Bar dataKey="visitors" fill="#4f46e5" radius={[6, 6, 0, 0]} maxBarSize={28} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </PremiumCard>
    );
};

export default DailyTraffic;
