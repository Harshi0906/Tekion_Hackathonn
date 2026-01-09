import React from 'react';
import { MoreVertical } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const vehicleData = [
    { name: 'SUV', value: 12, color: '#6366f1' },
    { name: 'Sedan', value: 8, color: '#14b8a6' },
    { name: 'Truck', value: 5, color: '#f59e0b' },
    { name: 'Electric', value: 3, color: '#8b5cf6' },
];

const SalesCategory: React.FC = () => {
    const total = vehicleData.reduce((sum, item) => sum + item.value, 0);

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">Vehicle Sales by Category</h3>
                <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>

            <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={vehicleData}
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {vehicleData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px'
                            }}
                        />
                    </PieChart>
                </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-4">
                {vehicleData.map((item) => (
                    <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span
                                className="w-3 h-3 rounded-full"
                                style={{ backgroundColor: item.color }}
                            />
                            <span className="text-sm text-slate-600">{item.name}</span>
                        </div>
                        <span className="text-sm font-semibold text-slate-900">
                            {item.value} ({Math.round((item.value / total) * 100)}%)
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SalesCategory;
