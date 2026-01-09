import React from 'react';

const DataStatsOne: React.FC = () => {
    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3 2xl:gap-7.5">
            {/* Card 1: Test Drives Scheduled */}
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-slate-900">
                        12
                    </h2>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-600">Test Drives Scheduled</span>
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                            +15% this week
                        </span>
                    </div>
                </div>
            </div>

            {/* Card 2: Vehicles Sold This Month */}
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-slate-900">
                        8
                    </h2>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-600">Vehicles Sold This Month</span>
                        <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded">
                            +33% vs last month
                        </span>
                    </div>
                </div>
            </div>

            {/* Card 3: Active Leads */}
            <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
                <div className="space-y-2">
                    <h2 className="text-3xl font-bold text-slate-900">
                        24
                    </h2>
                    <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-slate-600">Active Leads</span>
                        <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                            6 hot leads
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DataStatsOne;
