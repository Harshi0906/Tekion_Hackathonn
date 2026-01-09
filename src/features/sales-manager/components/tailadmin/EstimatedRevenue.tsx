import React from 'react';
import { MoreVertical } from 'lucide-react';

const EstimatedRevenue: React.FC = () => {
    const monthlyTarget = 12; // vehicles
    const currentSales = 8; // vehicles sold this month
    const gaugePercentage = (currentSales / monthlyTarget) * 100;

    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-lg font-semibold text-slate-900">Sales Targets</h3>
                    <p className="text-sm text-slate-600 mt-1">Your performance this month</p>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>

            {/* Gauge Chart */}
            <div className="flex justify-center mb-10 pt-4">
                <div className="relative w-48 h-28">
                    <svg viewBox="0 0 200 110" className="w-full h-full overflow-visible">
                        {/* Background Arc */}
                        <path
                            d="M 20 90 A 80 80 0 0 1 180 90"
                            fill="none"
                            stroke="#e2e8f0"
                            strokeWidth="20"
                            strokeLinecap="round"
                        />
                        {/* Progress Arc */}
                        <path
                            d="M 20 90 A 80 80 0 0 1 180 90"
                            fill="none"
                            stroke="#6366f1"
                            strokeWidth="20"
                            strokeLinecap="round"
                            strokeDasharray={`${gaugePercentage * 2.51} ${251 - gaugePercentage * 2.51}`}
                            className="transition-all duration-1000"
                        />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-end pb-1">
                        <div className="text-xs text-slate-600 mb-1">Monthly Goal</div>
                        <div className="text-2xl font-bold text-slate-900">{currentSales}/{monthlyTarget}</div>
                        <div className="text-xs text-slate-500">vehicles</div>
                    </div>
                </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-7">
                {/* Quarterly Bonus Progress */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Quarterly Bonus</span>
                        <span className="text-sm font-semibold text-slate-900">73%</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-3">$5,250 / $7,200</div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                            className="bg-indigo-600 h-2 rounded-full transition-all duration-1000"
                            style={{ width: '73%' }}
                        />
                    </div>
                </div>

                {/* Commission Earned */}
                <div>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-slate-700">Commission Earned</span>
                        <span className="text-sm font-semibold text-slate-900">$12,400</span>
                    </div>
                    <div className="text-lg font-bold text-slate-900 mb-3">This Month</div>
                    <div className="w-full bg-slate-100 rounded-full h-2">
                        <div
                            className="bg-teal-500 h-2 rounded-full transition-all duration-1000"
                            style={{ width: '67%' }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EstimatedRevenue;
