import { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import api from '../../../lib/api';

const InventoryManagementPage = () => {
    const navigate = useNavigate();
    const [vehicles, setVehicles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            setLoading(true);
            const response = await api.get('/vehicles');
            setVehicles(response.data);
        } catch (error) {
            console.error("Error fetching inventory:", error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            'Available': 'bg-green-50 text-green-700 border-green-200',
            'Reserved': 'bg-amber-50 text-amber-700 border-amber-200',
            'Sold': 'bg-slate-100 text-slate-600 border-slate-200'
        };
        // Normalize status check
        const normalizedStatus = status ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase() : 'Available';
        return styles[normalizedStatus as keyof typeof styles] || styles.Available;
    };

    const filteredVehicles = vehicles.filter(v =>
        (v.model || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (v.make || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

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
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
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
                {filteredVehicles.map((car) => (
                    <div key={car.id} onClick={() => navigate(`/sales-manager/vehicle/${car.id}`)} className="cursor-pointer">
                        <PremiumCard className="overflow-hidden p-0 h-full flex flex-col group hover:shadow-lg transition-all duration-300">
                            {/* Vehicle Image */}
                            <div className="relative h-52 bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <img
                                    src={car.imageUrl || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'}
                                    alt={`${car.make} ${car.model}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3">
                                    <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${getStatusBadge(car.status)} backdrop-blur-sm bg-white/90`}>
                                        {car.status || 'Available'}
                                    </span>
                                </div>
                                <div className="absolute top-3 left-3">
                                    <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-slate-900/75 text-white backdrop-blur-sm">
                                        {car.make}
                                    </span>
                                </div>
                            </div>

                            {/* Vehicle Details */}
                            <div className="p-5 flex flex-col flex-1">
                                <div className="mb-3">
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-1 line-clamp-1">
                                        {car.year} {car.make} {car.model}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                                        <span>{car.trim || 'Standard'}</span>
                                        <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                                        <span>{car.mileage || '0'} miles</span>
                                    </div>
                                </div>

                                {/* Price and Action */}
                                <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">Price</p>
                                        <h4 className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                                            {car.price ? `$${car.price.toLocaleString()}` : 'Call for Price'}
                                        </h4>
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
            {filteredVehicles.length === 0 && !loading && (
                <div className="text-center py-12 text-slate-500">
                    No vehicles found.
                </div>
            )}
        </div>
    );
};

export default InventoryManagementPage;
