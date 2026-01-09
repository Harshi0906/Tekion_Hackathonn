import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import { PremiumCard } from '../../../../components/ui/PremiumCard';

const data = [
    { name: 'Your Files', value: 63, color: '#4f46e5' }, // Indigo-600
    { name: 'System', value: 25, color: '#0ea5e9' },    // Sky-500
    { name: 'Empty', value: 12, color: '#e2e8f0' },     // Slate-200
];

const PieCard = () => {
    return (
        <PremiumCard className="h-full min-h-[300px]">
            <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your Pie Chart</h3>
                <select className="bg-transparent text-sm text-slate-500 border-none outline-none">
                    <option>Monthly</option>
                    <option>Yearly</option>
                </select>
            </div>

            <div className="h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {data.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                            ))}
                        </Pie>
                        <Tooltip />
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                    <p className="text-xs text-slate-400">Total</p>
                    <p className="text-xl font-bold dark:text-white">100%</p>
                </div>
            </div>

            <div className="mt-6 flex justify-center gap-4">
                {data.map((item) => (
                    <div key={item.name} className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                        <span className="text-xs text-slate-400">{item.name}</span>
                        <span className="text-xs font-bold dark:text-white">{item.value}%</span>
                    </div>
                ))}
            </div>
        </PremiumCard>
    );
};

export default PieCard;
