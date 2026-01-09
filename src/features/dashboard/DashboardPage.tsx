import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, Plus, MapPin, Phone, Search, Settings, Trash2, Edit2, CheckCircle2, ChevronDown } from 'lucide-react';
import { PremiumCard } from '../../components/ui/PremiumCard';
import { PremiumButton } from '../../components/ui/PremiumButton';

const MOCK_DEALERSHIPS = [
    {
        id: 1,
        name: "Teko Downtown Luxury",
        location: "123 Innovation Blvd, Downtown",
        phone: "+1 (555) 123-4567",
        email: "downtown@teko.auto",
        status: "Active",
        inventory: 45,
        rating: 4.8
    },
    {
        id: 2,
        name: "Teko Westside Electric",
        location: "456 Eco Way, Westside",
        phone: "+1 (555) 987-6543",
        email: "westside@teko.auto",
        status: "Active",
        inventory: 32,
        rating: 4.9
    }
];

const DashboardPage = () => {
    const [dealerships, setDealerships] = useState(MOCK_DEALERSHIPS);
    const [showAddModal, setShowAddModal] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [locationFilter, setLocationFilter] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    // Form State
    const [formData, setFormData] = useState({
        name: '',
        location: '',
        phone: '',
        email: ''
    });

    const handleAddDealership = (e: React.FormEvent) => {
        e.preventDefault();
        const newDealership = {
            id: Date.now(),
            ...formData,
            status: "Active",
            inventory: 0,
            rating: 5.0
        };
        setDealerships([...dealerships, newDealership]);
        setShowAddModal(false);
        setFormData({ name: '', location: '', phone: '', email: '' });
    };

    const handleDelete = (id: number) => {
        setDealerships(dealerships.filter(d => d.id !== id));
    };

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950 p-6 md:p-8">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Admin Portal</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">dashboard</p>
                </div>
                <div className="flex gap-3">
                    <PremiumButton onClick={() => setShowAddModal(true)}>
                        <Plus className="w-4 h-4 mr-2" />
                        Add Dealership
                    </PremiumButton>
                </div>
            </header>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <PremiumCard className="bg-indigo-600 text-white border-none p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-indigo-200 text-xs font-semibold uppercase tracking-wider mb-1">Total Dealerships</p>
                            <h3 className="text-2xl font-bold">{dealerships.length}</h3>
                        </div>
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
                            <Building2 className="w-5 h-5 text-white" />
                        </div>
                    </div>
                </PremiumCard>
                <PremiumCard className="p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Total Inventory</p>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                                {dealerships.reduce((acc, curr) => acc + curr.inventory, 0)}
                            </h3>
                        </div>
                        <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg">
                            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                        </div>
                    </div>
                </PremiumCard>
                <PremiumCard className="p-4">
                    <div className="flex justify-between items-center">
                        <div>
                            <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-1">Network Status</p>
                            <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Active</h3>
                        </div>
                        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                            <Settings className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                        </div>
                    </div>
                </PremiumCard>
            </div>

            {/* Search and Filter */}
            <div className="mb-6 flex flex-col md:flex-row gap-4 md:items-center">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search dealerships..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                </div>

                <div className="flex gap-4">
                    <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <select
                            value={locationFilter}
                            onChange={(e) => setLocationFilter(e.target.value)}
                            className="pl-10 pr-10 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer min-w-[200px]"
                        >
                            <option value="">All Locations</option>
                            {Array.from(new Set(dealerships.map(d => d.location.split(', ')[1] || d.location))).map(loc => (
                                <option key={loc} value={loc}>{loc}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>

                    <div className="relative">
                        <CheckCircle2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <select
                            value={statusFilter}
                            onChange={(e) => setStatusFilter(e.target.value)}
                            className="pl-10 pr-10 py-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none cursor-pointer min-w-[150px]"
                        >
                            <option value="">All Status</option>
                            {Array.from(new Set(dealerships.map(d => d.status))).map(status => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>
                        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 mt-0.5 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                </div>
            </div>

            {/* Dealerships Table */}
            <PremiumCard className="overflow-hidden p-0">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Dealership Name</th>
                                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Location</th>
                                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Status</th>
                                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Inventory</th>
                                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500">Rating</th>
                                <th className="py-4 px-6 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                            <AnimatePresence>
                                {dealerships.filter(d =>
                                    (d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                        d.location.toLowerCase().includes(searchTerm.toLowerCase())) &&
                                    (locationFilter === "" || d.location.includes(locationFilter)) &&
                                    (statusFilter === "" || d.status === statusFilter)
                                ).map((dealer) => (
                                    <motion.tr
                                        key={dealer.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                                    >
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                                                    <Building2 className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <p className="font-semibold text-slate-900 dark:text-white">{dealer.name}</p>
                                                    <p className="text-xs text-slate-500">{dealer.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex flex-col text-sm text-slate-600 dark:text-slate-400">
                                                <span className="flex items-center gap-2">
                                                    <MapPin className="w-3 h-3" />
                                                    {dealer.location}
                                                </span>
                                                <span className="flex items-center gap-2 mt-1">
                                                    <Phone className="w-3 h-3" />
                                                    {dealer.phone}
                                                </span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6">
                                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${dealer.status === 'Active'
                                                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400'
                                                : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-400'
                                                }`}>
                                                {dealer.status}
                                            </span>
                                        </td>
                                        <td className="py-4 px-6 text-slate-600 dark:text-slate-400 font-medium">
                                            {dealer.inventory} cars
                                        </td>
                                        <td className="py-4 px-6">
                                            <div className="flex items-center gap-1 text-slate-900 dark:text-white font-medium">
                                                <span>{dealer.rating}</span>
                                                <span className="text-slate-400 text-xs">/ 5.0</span>
                                            </div>
                                        </td>
                                        <td className="py-4 px-6 text-right">
                                            <div className="flex justify-end gap-2 text-slate-400">
                                                <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors hover:text-indigo-500">
                                                    <Edit2 className="w-4 h-4" />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(dealer.id)}
                                                    className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors hover:text-red-500"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </motion.tr>
                                ))}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>
                {dealerships.length === 0 && (
                    <div className="text-center py-12">
                        <Building2 className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                        <p className="text-slate-500">No dealerships found.</p>
                    </div>
                )}
            </PremiumCard>

            {/* Add Dealership Modal */}
            <AnimatePresence>
                {showAddModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setShowAddModal(false)}
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-white dark:bg-slate-900 rounded-2xl p-6 w-full max-w-lg z-10 shadow-2xl"
                        >
                            <h2 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Add New Dealership</h2>
                            <form onSubmit={handleAddDealership} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Dealership Name</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.name}
                                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="e.g. Teko Luxury Motors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Location</label>
                                    <input
                                        required
                                        type="text"
                                        value={formData.location}
                                        onChange={e => setFormData({ ...formData, location: e.target.value })}
                                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                        placeholder="e.g. 123 Main St, City"
                                    />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Phone</label>
                                        <input
                                            required
                                            type="tel"
                                            value={formData.phone}
                                            onChange={e => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            placeholder="+1 (555) 000-0000"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                                        <input
                                            required
                                            type="email"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                            placeholder="contact@dealeship.com"
                                        />
                                    </div>
                                </div>
                                <div className="flex gap-3 mt-6 pt-4">
                                    <button
                                        type="button"
                                        onClick={() => setShowAddModal(false)}
                                        className="flex-1 px-4 py-2 text-slate-700 dark:text-slate-300 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
                                    >
                                        Cancel
                                    </button>
                                    <PremiumButton type="submit" className="flex-1 justify-center">
                                        Create Dealership
                                    </PremiumButton>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default DashboardPage;
