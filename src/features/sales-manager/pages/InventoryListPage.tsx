import { useState, useEffect } from 'react';
import { voiceCrmApi } from '../services/voiceCrmApi';
import { InventoryItem } from '../types/voiceCrm.types';
import { Loader2, AlertCircle, Search, Filter, Car, ChevronLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const InventoryListPage = () => {
    const navigate = useNavigate();
    const [inventory, setInventory] = useState<InventoryItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchInventory();
    }, []);

    const fetchInventory = async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await voiceCrmApi.getInventory();
            setInventory(data);
        } catch (err: any) {
            setError(err.response?.data?.message || err.message || 'Failed to fetch inventory');
        } finally {
            setLoading(false);
        }
    };

    const filteredInventory = inventory.filter(item =>
        JSON.stringify(item).toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <button
                        onClick={() => navigate('/sales-manager/voice-crm')}
                        className="flex items-center text-sm text-slate-500 hover:text-indigo-600 mb-2 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to Voice CRM
                    </button>
                    <h1 className="text-3xl font-bold text-slate-900">Inventory</h1>
                    <p className="text-slate-600 mt-1">
                        View and manage current vehicle stock
                    </p>
                </div>
            </div>

            {/* Controls */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search make, model, VIN..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none"
                    />
                </div>
                <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-700">
                    <Filter className="w-4 h-4" />
                    Filters
                </button>
            </div>

            {/* Content */}
            {loading ? (
                <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
                </div>
            ) : error ? (
                <div className="bg-red-50 border border-red-100 text-red-700 p-4 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    {error}
                </div>
            ) : filteredInventory.length === 0 ? (
                <div className="bg-white p-12 text-center rounded-xl border border-slate-200">
                    <Car className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-slate-900">No vehicles found</h3>
                    <p className="text-slate-500">Try adjusting your search terms</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredInventory.map((item, index) => (
                        <div key={index} onClick={() => navigate(`/sales-manager/vehicle/${item.id}`)} className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer">
                            <div className="aspect-video bg-slate-100 relative overflow-hidden">
                                {item.imageUrl ? (
                                    <img src={item.imageUrl} alt={`${item.make} ${item.model}`} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-slate-400">
                                        <Car className="w-12 h-12" />
                                    </div>
                                )}
                                <div className="absolute top-2 right-2 bg-white/90 backdrop-blur px-2 py-1 rounded text-xs font-bold text-slate-900 shadow-sm">
                                    {item.status || 'In Stock'}
                                </div>
                            </div>
                            <div className="p-4 space-y-3">
                                <div>
                                    <h3 className="font-bold text-lg text-slate-900">{item.year} {item.make} {item.model}</h3>
                                    <p className="text-sm text-slate-500">{item.trim || 'Standard Trim'}</p>
                                </div>

                                <div className="grid grid-cols-2 gap-2 text-sm">
                                    <div className="bg-slate-50 p-2 rounded">
                                        <p className="text-xs text-slate-500">Mileage</p>
                                        <p className="font-medium text-slate-900">{item.mileage || 'New'}</p>
                                    </div>
                                    <div className="bg-slate-50 p-2 rounded">
                                        <p className="text-xs text-slate-500">Price</p>
                                        <p className="font-medium text-indigo-600">{item.price ? `$${item.price.toLocaleString()}` : 'Call for Price'}</p>
                                    </div>
                                </div>

                                <div className="pt-3 border-t border-slate-100 flex justify-between items-center">
                                    <span className="text-xs font-mono text-slate-400 bg-slate-50 px-2 py-1 rounded">{item.vin || 'NO VIN'}</span>
                                    <button className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View Details</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default InventoryListPage;
