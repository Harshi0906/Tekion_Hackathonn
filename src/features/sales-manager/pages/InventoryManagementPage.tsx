import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { PremiumCard } from '../../../components/ui/PremiumCard';

const InventoryManagementPage = () => {
    const [vehicles] = useState([
        { id: 'V001', model: 'Tesla Model S Plaid', year: 2024, price: '$89,990', status: 'Available', stock: 3, image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=400' },
        { id: 'V002', model: 'Porsche Taycan', year: 2023, price: '$92,550', status: 'Reserved', stock: 1, image: 'https://images.unsplash.com/photo-1614200187524-dc411a4731ac?auto=format&fit=crop&q=80&w=400' },
        { id: 'V003', model: 'Mercedes EQS', year: 2024, price: '$104,400', status: 'Available', stock: 5, image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=400' },
        { id: 'V004', model: 'Audi e-tron GT', year: 2023, price: '$106,500', status: 'Sold', stock: 0, image: 'https://images.unsplash.com/photo-1617042858100-36de91cc308a?auto=format&fit=crop&q=80&w=400' },
        { id: 'V005', model: 'BMW iX xDrive50', year: 2024, price: '$87,250', status: 'Available', stock: 4, image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=400' },
        { id: 'V006', model: 'Lucid Air Dream', year: 2024, price: '$139,000', status: 'Reserved', stock: 2, image: 'https://images.unsplash.com/photo-1617704548623-340376564e68?auto=format&fit=crop&q=80&w=400' },
    ]);

    const getStatusBadge = (status: string) => {
        const styles = {
            'Available': 'bg-green-50 text-green-700 border-green-200',
            'Reserved': 'bg-amber-50 text-amber-700 border-amber-200',
            'Sold': 'bg-slate-100 text-slate-600 border-slate-200'
        };
        return styles[status as keyof typeof styles] || styles.Available;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Inventory Management</h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">Manage vehicle stock and pricing</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search inventory..."
                            className="pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    </div>
                    <button className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm">
                        <Plus className="h-4 w-4" />
                        Add Vehicle
                    </button>
                </div>
            </div>

            {/* Vehicle Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {vehicles.map((car) => (
                    <div key={car.id}>
                        <PremiumCard className="overflow-hidden p-0 h-full flex flex-col group">
                            {/* Vehicle Image */}
                            <div className="relative h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <img
                                    src={car.image}
                                    alt={car.model}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3">
                                    <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${getStatusBadge(car.status)} backdrop-blur-sm bg-white/90`}>
                                        {car.status}
                                    </span>
                                </div>
                                <div className="absolute top-3 left-3">
                                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-900/75 text-white backdrop-blur-sm">
                                        {car.id}
                                    </span>
                                </div>
                            </div>

                            {/* Vehicle Details */}
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-3">
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 line-clamp-1">
                                        {car.model}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                                        <span>{car.year}</span>
                                        <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                                        <span>Stock: <span className="font-semibold text-slate-900 dark:text-white">{car.stock}</span></span>
                                    </div>
                                </div>

                                {/* Price and Action */}
                                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Price</p>
                                        <h4 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{car.price}</h4>
                                    </div>
                                    <button className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </PremiumCard>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default InventoryManagementPage;
