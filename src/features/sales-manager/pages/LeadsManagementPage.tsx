import { useState } from 'react';
import { Search, Filter, MoreVertical, Mail } from 'lucide-react';
import { PremiumCard } from '../../../components/ui/PremiumCard';

const LeadsManagementPage = () => {
    const [leads] = useState([
        { id: 1, name: 'Sarah Wilson', email: 'sarah.w@example.com', phone: '+1 (555) 123-4567', interest: 'Tesla Model 3', status: 'New', assignedTo: 'John D.', date: '2023-10-24' },
        { id: 2, name: 'Michael Brown', email: 'm.brown@example.com', phone: '+1 (555) 987-6543', interest: 'BMW X5', status: 'Contacted', assignedTo: 'Sarah M.', date: '2023-10-23' },
        { id: 3, name: 'Emily Davis', email: 'emily.d@example.com', phone: '+1 (555) 456-7890', interest: 'Mercedes EQS', status: 'Test Drive', assignedTo: 'Mike R.', date: '2023-10-22' },
        { id: 4, name: 'James Wilson', email: 'j.wilson@example.com', phone: '+1 (555) 222-3333', interest: 'Porsche Taycan', status: 'Negotiation', assignedTo: 'John D.', date: '2023-10-21' },
    ]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'New': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'Contacted': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'Test Drive': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            case 'Negotiation': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            case 'Closed': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Leads Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Track and assign potential customers</p>
                </div>
                <div className="flex gap-2">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search leads..."
                            className="pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <button className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg text-slate-500 hover:text-indigo-600">
                        <Filter className="h-4 w-4" />
                    </button>
                </div>
            </div>

            <PremiumCard className="overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead Name</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Interest</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned To</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            {leads.map((lead) => (
                                <tr
                                    key={lead.id}
                                    className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                >
                                    <td className="px-6 py-4">
                                        <div className="flex flex-col">
                                            <span className="font-semibold text-slate-900 dark:text-white">{lead.name}</span>
                                            <div className="flex items-center gap-2 text-xs text-slate-500 mt-1">
                                                <Mail className="w-3 h-3" /> {lead.email}
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-sm text-slate-700 dark:text-slate-300">{lead.interest}</span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                                            {lead.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                                                {lead.assignedTo.charAt(0)}
                                            </div>
                                            <span className="text-sm text-slate-600 dark:text-slate-400">{lead.assignedTo}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-slate-500">
                                        {lead.date}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 rounded transition-colors text-slate-400 hover:text-slate-600">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </PremiumCard>
        </div>
    );
};

export default LeadsManagementPage;
