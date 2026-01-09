import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ChevronDown } from 'lucide-react';

const data = [
    { name: 'Desktop', value: 65, color: '#3C50E0' },
    { name: 'Tablet', value: 34, color: '#80CAEE' },
    { name: 'Mobile', value: 12, color: '#0FADCF' },
    { name: 'Unknown', value: 56, color: '#8FD0EF' },
];

const ChartTwo: React.FC = () => {
    return (
        <div className="col-span-12 rounded-sm border border-slate-200 bg-white px-5 pt-7.5 pb-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-7.5 xl:col-span-4">
            <div className="mb-3 justify-between gap-4 sm:flex">
                <div>
                    <h5 className="text-xl font-semibold text-black dark:text-white">
                        Lead Analytics
                    </h5>
                </div>
                <div>
                    <div className="relative z-20 inline-block">
                        <span className="absolute top-1/2 left-2 -translate-y-1/2">
                            <ChevronDown className="w-3 h-3 text-slate-500" />
                        </span>
                        <select className="relative z-20 inline-flex appearance-none bg-transparent py-1 pl-8 pr-3 text-sm font-medium outline-none text-slate-500 dark:text-slate-400">
                            <option value="">Yearly</option>
                            <option value="">Monthly</option>
                        </select>
                    </div>
                </div>
            </div>

            <div className="mb-2">
                <div className="mx-auto flex justify-center">
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={data}
                                    innerRadius={60}
                                    outerRadius={80}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {data.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip
                                    contentStyle={{ borderRadius: '4px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)', fontFamily: 'Plus Jakarta Sans' }}
                                />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="-mx-8 flex flex-wrap items-center justify-center gap-y-3">
                <div className="w-full px-8 sm:w-1/2">
                    <div className="flex w-full items-center">
                        <span className="mr-2 block h-3 w-full max-w-3 rounded-full bg-indigo-600"></span>
                        <p className="flex w-full justify-between text-sm font-medium text-black dark:text-white">
                            <span> Desktop </span>
                            <span> 65% </span>
                        </p>
                    </div>
                </div>
                <div className="w-full px-8 sm:w-1/2">
                    <div className="flex w-full items-center">
                        <span className="mr-2 block h-3 w-full max-w-3 rounded-full bg-cyan-400"></span>
                        <p className="flex w-full justify-between text-sm font-medium text-black dark:text-white">
                            <span> Tablet </span>
                            <span> 34% </span>
                        </p>
                    </div>
                </div>
                <div className="w-full px-8 sm:w-1/2">
                    <div className="flex w-full items-center">
                        <span className="mr-2 block h-3 w-full max-w-3 rounded-full bg-cyan-600"></span>
                        <p className="flex w-full justify-between text-sm font-medium text-black dark:text-white">
                            <span> Mobile </span>
                            <span> 45% </span>
                        </p>
                    </div>
                </div>
                <div className="w-full px-8 sm:w-1/2">
                    <div className="flex w-full items-center">
                        <span className="mr-2 block h-3 w-full max-w-3 rounded-full bg-sky-300"></span>
                        <p className="flex w-full justify-between text-sm font-medium text-black dark:text-white">
                            <span> Unknown </span>
                            <span> 12% </span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ChartTwo;
