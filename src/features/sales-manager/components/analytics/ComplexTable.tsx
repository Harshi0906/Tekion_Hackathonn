import { PremiumCard } from '../../../../components/ui/PremiumCard';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

const tableData = [
    { name: 'Horizon UI PRO', status: 'Approved', date: '21 Oct 2023', progress: 75 },
    { name: 'Horizon UI Free', status: 'Disable', date: '18 Nov 2023', progress: 30 },
    { name: 'Marketplace', status: 'Error', date: '24 Oct 2023', progress: 90 },
    { name: 'Weekly Updates', status: 'Approved', date: '12 Nov 2023', progress: 50 },
];

const ComplexTable = () => {
    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Approved': return <CheckCircle2 className="w-5 h-5 text-green-500" />;
            case 'Disable': return <XCircle className="w-5 h-5 text-red-500" />;
            case 'Error': return <AlertCircle className="w-5 h-5 text-orange-500" />;
            default: return null;
        }
    };

    return (
        <PremiumCard className="overflow-hidden">
            <div className="mb-4 px-4 pt-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Complex Table</h3>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="border-b border-slate-100 dark:border-slate-800">
                        <tr>
                            <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase">Name</th>
                            <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase">Status</th>
                            <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase">Date</th>
                            <th className="text-left py-3 px-4 text-xs font-bold text-slate-400 uppercase">Progress</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tableData.map((row, idx) => (
                            <tr key={idx} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                                <td className="py-4 px-4 text-sm font-bold text-slate-900 dark:text-white">{row.name}</td>
                                <td className="py-4 px-4">
                                    <div className={`flex items-center gap-2 px-2.5 py-1 rounded-full w-fit text-xs font-semibold
                                        ${row.status === 'Approved' ? 'bg-green-50 text-green-600 dark:bg-green-900/20 dark:text-green-400' :
                                            row.status === 'Disable' ? 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' :
                                                'bg-orange-50 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400'
                                        }`}>
                                        {getStatusIcon(row.status)}
                                        {row.status}
                                    </div>
                                </td>
                                <td className="py-4 px-4 text-sm font-bold text-slate-900 dark:text-white">{row.date}</td>
                                <td className="py-4 px-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-sm font-bold text-slate-900 dark:text-white w-8">{row.progress}%</span>
                                        <div className="h-2 w-24 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                                            <div
                                                className="h-full bg-indigo-500 rounded-full"
                                                style={{ width: `${row.progress}%` }}
                                            />
                                        </div>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </PremiumCard>
    );
};

export default ComplexTable;
