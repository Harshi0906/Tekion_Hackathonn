import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
    { name: 'Jan', vehiclesSold: 5, conversionRate: 18 },
    { name: 'Feb', vehiclesSold: 7, conversionRate: 22 },
    { name: 'Mar', vehiclesSold: 6, conversionRate: 20 },
    { name: 'Apr', vehiclesSold: 9, conversionRate: 25 },
    { name: 'May', vehiclesSold: 8, conversionRate: 23 },
    { name: 'Jun', vehiclesSold: 10, conversionRate: 28 },
    { name: 'Jul', vehiclesSold: 11, conversionRate: 30 },
    { name: 'Aug', vehiclesSold: 9, conversionRate: 26 },
    { name: 'Sep', vehiclesSold: 12, conversionRate: 32 },
    { name: 'Oct', vehiclesSold: 10, conversionRate: 29 },
    { name: 'Nov', vehiclesSold: 13, conversionRate: 35 },
    { name: 'Dec', vehiclesSold: 15, conversionRate: 38 },
];

const ChartOne: React.FC = () => {
    const [activeTab, setActiveTab] = useState('Monthly');

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            {/* Header with tabs */}
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-1">Sales Performance</h3>
                    <p className="text-sm text-slate-600">Track your monthly sales and conversion metrics</p>
                </div>
                <div className="flex gap-2 bg-slate-100 rounded-lg p-1">
                    {['Monthly', 'Quarterly', 'Annually'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-1.5 text-xs font-medium rounded-md transition-all ${activeTab === tab
                                    ? 'bg-white text-slate-900 shadow-sm'
                                    : 'text-slate-600 hover:text-slate-900'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                    <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-2xl font-bold text-slate-900">115</span>
                        <span className="text-sm font-medium text-green-600">+12.5%</span>
                    </div>
                    <p className="text-sm text-slate-600">Vehicles Sold (YTD)</p>
                </div>
                <div>
                    <div className="flex items-baseline gap-2 mb-1">
                        <span className="text-2xl font-bold text-slate-900">27.8%</span>
                        <span className="text-sm font-medium text-green-600">+3.2%</span>
                    </div>
                    <p className="text-sm text-slate-600">Avg. Conversion Rate</p>
                </div>
            </div>

            {/* Chart */}
            <div className="h-[300px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorVehicles" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="colorConversion" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.2} />
                                <stop offset="95%" stopColor="#14b8a6" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis
                            dataKey="name"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                            dy={10}
                        />
                        <YAxis
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: '#64748b', fontSize: 12 }}
                        />
                        <Tooltip
                            contentStyle={{
                                backgroundColor: '#fff',
                                border: '1px solid #e2e8f0',
                                borderRadius: '8px',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
                            }}
                        />
                        <Area
                            type="monotone"
                            dataKey="vehiclesSold"
                            stroke="#6366f1"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorVehicles)"
                            name="Vehicles Sold"
                        />
                        <Area
                            type="monotone"
                            dataKey="conversionRate"
                            stroke="#14b8a6"
                            strokeWidth={2}
                            fillOpacity={1}
                            fill="url(#colorConversion)"
                            name="Conversion Rate %"
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default ChartOne;
