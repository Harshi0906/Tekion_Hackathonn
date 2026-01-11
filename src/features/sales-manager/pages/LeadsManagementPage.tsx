import { useState, useEffect } from 'react';
import { Search, Mail, Phone, UserPlus, Calendar, Loader2 } from 'lucide-react';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { Lead } from '../types/lead.types';
import { leadService } from '../services/leadService';
import api from '../../../lib/api';

interface Customer {
    id: string;
    name: string;
    email: string;
    phoneNumber: string;
    address?: string;
}

interface SalesRep {
    id: string;
    username: string;
}

const LeadsManagementPage = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [customers, setCustomers] = useState<Customer[]>([]);
    const [salesReps, setSalesReps] = useState<SalesRep[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [statusFilter, setStatusFilter] = useState<string>('');
    const [showCustomerModal, setShowCustomerModal] = useState(false);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setIsLoading(true);
            const [leadsRes, customersRes, repsRes] = await Promise.all([
                leadService.getAllLeads(),
                api.get('/customers'),
                api.get('/auth/sales-reps')
            ]);
            setLeads(leadsRes);
            setCustomers(customersRes.data);
            setSalesReps(repsRes.data);
        } catch (error) {
            console.error('Failed to fetch data:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleCreateLeadFromCustomer = async (customer: Customer) => {
        try {
            const newLead = await leadService.createLeadFromCustomer({
                customerId: customer.id,
                customerName: customer.name,
                customerEmail: customer.email,
                customerPhone: customer.phoneNumber
            });
            setLeads([newLead, ...leads]);
            setShowCustomerModal(false);
        } catch (error) {
            console.error('Failed to create lead:', error);
        }
    };

    const handleAssignSalesPerson = async (leadId: string, rep: SalesRep) => {
        try {
            const updatedLead = await leadService.assignSalesPerson(leadId, rep.id, rep.username);
            setLeads(leads.map(l => l.id === leadId ? updatedLead : l));
        } catch (error) {
            console.error('Failed to assign sales person:', error);
        }
    };

    const handleUpdateStatus = async (leadId: string, newStatus: string) => {
        try {
            const updatedLead = await leadService.updateLeadStatus(leadId, newStatus);
            setLeads(leads.map(l => l.id === leadId ? updatedLead : l));
        } catch (error) {
            console.error('Failed to update status:', error);
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'NEW': return 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400';
            case 'CONTACTED': return 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400';
            case 'TEST_DRIVE': return 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400';
            case 'NEGOTIATION': return 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400';
            case 'COMPLETED': return 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400';
            case 'LOST': return 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400';
            default: return 'bg-slate-100 text-slate-700';
        }
    };

    const getNextStatus = (currentStatus: string): string | null => {
        const statusFlow: Record<string, string> = {
            'NEW': 'CONTACTED',
            'CONTACTED': 'TEST_DRIVE',
            'TEST_DRIVE': 'NEGOTIATION',
            'NEGOTIATION': 'COMPLETED'
        };
        return statusFlow[currentStatus] || null;
    };

    const filteredLeads = leads.filter(lead => {
        const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            lead.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesStatus = !statusFilter || lead.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    // Get customers that don't have leads yet
    const customersWithoutLeads = customers.filter(
        customer => !leads.some(lead => lead.customerId === customer.id)
    );

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Leads Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Track and manage potential customers</p>
                </div>
                <PremiumButton
                    onClick={() => setShowCustomerModal(true)}
                    className="flex items-center gap-2"
                >
                    <UserPlus className="w-4 h-4" />
                    Create Lead from Customer
                </PremiumButton>
            </div>

            {/* Filters */}
            <div className="flex gap-3">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search leads..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                </div>
                <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                    <option value="">All Statuses</option>
                    <option value="NEW">New</option>
                    <option value="CONTACTED">Contacted</option>
                    <option value="TEST_DRIVE">Test Drive</option>
                    <option value="NEGOTIATION">Negotiation</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="LOST">Lost</option>
                </select>
            </div>

            {/* Leads Table */}
            <PremiumCard className="overflow-hidden">
                {isLoading ? (
                    <div className="flex flex-col items-center justify-center py-12 text-slate-400">
                        <Loader2 className="w-8 h-8 animate-spin mb-2" />
                        <p>Loading leads...</p>
                    </div>
                ) : filteredLeads.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                        <UserPlus className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                        <p className="text-slate-500">No leads found. Create one from a customer!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800">
                                <tr>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Lead Name</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Interest</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Assigned To</th>
                                    <th className="px-6 py-4 text-left text-xs font-semibold text-slate-500 uppercase tracking-wider">Created</th>
                                    <th className="px-6 py-4 text-right text-xs font-semibold text-slate-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {filteredLeads.map((lead) => (
                                    <tr
                                        key={lead.id}
                                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                    >
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col">
                                                <span className="font-semibold text-slate-900 dark:text-white">{lead.name}</span>
                                                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                                                    <div className="flex items-center gap-1">
                                                        <Mail className="w-3 h-3" /> {lead.email}
                                                    </div>
                                                    {lead.phoneNumber && (
                                                        <div className="flex items-center gap-1">
                                                            <Phone className="w-3 h-3" /> {lead.phoneNumber}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="text-sm text-slate-700 dark:text-slate-300">
                                                {lead.interestVehicleName || 'General Inquiry'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(lead.status)}`}>
                                                {lead.status.replace('_', ' ')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {lead.assignedSalesPersonName ? (
                                                <div className="flex items-center gap-2">
                                                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-xs font-bold">
                                                        {lead.assignedSalesPersonName.charAt(0)}
                                                    </div>
                                                    <span className="text-sm text-slate-600 dark:text-slate-400">{lead.assignedSalesPersonName}</span>
                                                </div>
                                            ) : (
                                                <div className="relative group/assign">
                                                    <button className="text-xs text-indigo-600 hover:text-indigo-700 font-medium">
                                                        Assign →
                                                    </button>
                                                    <div className="absolute left-0 bottom-full mb-2 w-48 bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 opacity-0 invisible group-hover/assign:opacity-100 group-hover/assign:visible transition-all z-50 p-2">
                                                        <p className="text-[10px] font-bold text-slate-400 uppercase px-2 mb-1">Select Sales Rep</p>
                                                        {salesReps.map(rep => (
                                                            <button
                                                                key={rep.id}
                                                                onClick={() => handleAssignSalesPerson(lead.id, rep)}
                                                                className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-indigo-50 dark:hover:bg-indigo-900/40 text-slate-700 dark:text-slate-300 transition-colors"
                                                            >
                                                                {rep.username}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-1 text-xs text-slate-500">
                                                <Calendar className="w-3 h-3" />
                                                {new Date(lead.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                {getNextStatus(lead.status) && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(lead.id, getNextStatus(lead.status)!)}
                                                        className="px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-lg hover:bg-indigo-200 dark:hover:bg-indigo-900/50 transition-colors"
                                                    >
                                                        → {getNextStatus(lead.status)!.replace('_', ' ')}
                                                    </button>
                                                )}
                                                {lead.status !== 'COMPLETED' && lead.status !== 'LOST' && (
                                                    <button
                                                        onClick={() => handleUpdateStatus(lead.id, 'LOST')}
                                                        className="px-3 py-1 text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-lg hover:bg-red-200 dark:hover:bg-red-900/50 transition-colors"
                                                    >
                                                        Mark Lost
                                                    </button>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </PremiumCard>

            {/* Customer Modal */}
            {showCustomerModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
                        <div className="p-6 border-b border-slate-200 dark:border-slate-800">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Create Lead from Customer</h2>
                            <p className="text-slate-500 dark:text-slate-400 mt-1">Select a customer to create a new lead</p>
                        </div>
                        <div className="p-6 overflow-y-auto max-h-[60vh]">
                            {customersWithoutLeads.length === 0 ? (
                                <p className="text-center text-slate-500 py-8">All customers already have leads</p>
                            ) : (
                                <div className="space-y-2">
                                    {customersWithoutLeads.map(customer => (
                                        <button
                                            key={customer.id}
                                            onClick={() => handleCreateLeadFromCustomer(customer)}
                                            className="w-full p-4 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-all text-left"
                                        >
                                            <div className="font-semibold text-slate-900 dark:text-white">{customer.name}</div>
                                            <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                                                <div className="flex items-center gap-1">
                                                    <Mail className="w-3 h-3" /> {customer.email}
                                                </div>
                                                {customer.phoneNumber && (
                                                    <div className="flex items-center gap-1">
                                                        <Phone className="w-3 h-3" /> {customer.phoneNumber}
                                                    </div>
                                                )}
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                        <div className="p-6 border-t border-slate-200 dark:border-slate-800">
                            <PremiumButton
                                variant="secondary"
                                onClick={() => setShowCustomerModal(false)}
                                className="w-full"
                            >
                                Close
                            </PremiumButton>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LeadsManagementPage;
