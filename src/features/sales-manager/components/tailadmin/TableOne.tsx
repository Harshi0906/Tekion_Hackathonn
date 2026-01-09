import React from 'react';
import { Eye, Trash2, Download } from 'lucide-react';

const TableOne: React.FC = () => {
    const leads = [
        {
            name: 'Robert Fox',
            email: 'robert@example.com',
            price: '$3,500',
            status: 'Pending',
            date: 'Oct 24, 2024'
        },
        {
            name: 'Jeffery word',
            email: 'jeffery@example.com',
            price: '$4,200',
            status: 'Paid',
            date: 'Oct 22, 2024'
        },
        {
            name: 'Jhon Doe',
            email: 'jhon@example.com',
            price: '$2,700',
            status: 'Paid',
            date: 'Oct 21, 2024'
        },
        {
            name: 'Cody Fisher',
            email: 'cody@example.com',
            price: '$5,400',
            status: 'Unpaid',
            date: 'Oct 20, 2024'
        },
    ];

    return (
        <div className="rounded-sm border border-slate-200 bg-white px-5 pt-6 pb-2.5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:px-7.5 xl:pb-1">
            <h4 className="mb-6 text-xl font-semibold text-black dark:text-white">
                Recent Leads
            </h4>
            <div className="flex flex-col">
                <div className="grid grid-cols-3 rounded-sm bg-slate-50 dark:bg-slate-800 sm:grid-cols-5">
                    <div className="p-2.5 xl:p-5">
                        <h5 className="text-sm font-medium uppercase xsm:text-base text-slate-500 dark:text-slate-400">Customer</h5>
                    </div>
                    <div className="p-2.5 text-center xl:p-5">
                        <h5 className="text-sm font-medium uppercase xsm:text-base text-slate-500 dark:text-slate-400">Budget</h5>
                    </div>
                    <div className="p-2.5 text-center xl:p-5">
                        <h5 className="text-sm font-medium uppercase xsm:text-base text-slate-500 dark:text-slate-400">Status</h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5">
                        <h5 className="text-sm font-medium uppercase xsm:text-base text-slate-500 dark:text-slate-400">Date</h5>
                    </div>
                    <div className="hidden p-2.5 text-center sm:block xl:p-5">
                        <h5 className="text-sm font-medium uppercase xsm:text-base text-slate-500 dark:text-slate-400">Action</h5>
                    </div>
                </div>

                {leads.map((lead, key) => (
                    <div
                        className={`grid grid-cols-3 sm:grid-cols-5 ${key === leads.length - 1
                                ? ''
                                : 'border-b border-slate-100 dark:border-slate-800'
                            }`}
                        key={key}
                    >
                        <div className="flex items-center gap-3 p-2.5 xl:p-5">
                            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-slate-100 dark:bg-slate-700 items-center justify-center flex text-slate-500 font-bold">
                                {lead.name.charAt(0)}
                            </div>
                            <div>
                                <h5 className="hidden font-medium text-black dark:text-white sm:block">
                                    {lead.name}
                                </h5>
                                <p className="text-xs font-medium text-slate-500">{lead.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-center p-2.5 xl:p-5">
                            <p className="text-black dark:text-white font-medium">{lead.price}</p>
                        </div>

                        <div className="flex items-center justify-center p-2.5 xl:p-5">
                            <p className={`inline-flex rounded-full bg-opacity-10 py-1 px-3 text-sm font-medium ${lead.status === 'Paid' ? 'bg-green-500 text-green-600' :
                                    lead.status === 'Unpaid' ? 'bg-red-500 text-red-600' :
                                        'bg-yellow-500 text-yellow-600'
                                }`}>
                                {lead.status}
                            </p>
                        </div>

                        <div className="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
                            <p className="text-slate-500 dark:text-slate-400 font-medium">{lead.date}</p>
                        </div>

                        <div className="hidden items-center justify-center p-2.5 sm:flex xl:p-5">
                            <div className="flex items-center space-x-3.5">
                                <button className="hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-500 dark:text-slate-400 transition-colors">
                                    <Eye className="w-5 h-5" />
                                </button>
                                <button className="hover:text-red-600 dark:hover:text-red-400 text-slate-500 dark:text-slate-400 transition-colors">
                                    <Trash2 className="w-5 h-5" />
                                </button>
                                <button className="hover:text-indigo-600 dark:hover:text-indigo-400 text-slate-500 dark:text-slate-400 transition-colors">
                                    <Download className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TableOne;
