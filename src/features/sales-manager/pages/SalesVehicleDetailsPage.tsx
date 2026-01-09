import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Edit, Trash2, Calendar, AlertCircle, Loader2 } from 'lucide-react';
import api from '../../../lib/api';

interface VehicleSpecs {
    acceleration?: string;
    range?: string;
    topSpeed?: string;
    drivetrain?: string;
}

interface Vehicle {
    id: string;
    make: string;
    model: string;
    year: number;
    price: string;
    status: string;
    trim?: string;
    mileage?: string;
    vin?: string;
    imageUrl?: string;
    images?: string[];
    description?: string;
    specs?: VehicleSpecs;
    // Add missing root-level properties potentially returned by backend
    acceleration?: string;
    range?: string;
    topSpeed?: string;
}

const SalesVehicleDetailsPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [vehicle, setVehicle] = useState<Vehicle | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchVehicle = async () => {
            if (!id) return;
            setLoading(true);
            try {
                // Fetch from backend
                const response = await api.get(`/vehicles/${id}`);
                setVehicle(response.data);
            } catch (err: any) {
                console.error("Error fetching vehicle:", err);
                setError("Failed to load vehicle details.");
            } finally {
                setLoading(false);
            }
        };

        fetchVehicle();
    }, [id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-indigo-600" />
            </div>
        );
    }

    if (error || !vehicle) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
                <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Vehicle not found</h2>
                <p className="text-slate-500 mb-6">{error || "The vehicle you requested does not exist."}</p>
                <button
                    onClick={() => navigate('/sales-manager/inventory')}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
                >
                    Back to Inventory
                </button>
            </div>
        );
    }

    const getStatusColor = (status: string) => {
        switch (status?.toLowerCase()) {
            case 'available': return 'bg-green-100 text-green-800 border-green-200';
            case 'reserved': return 'bg-amber-100 text-amber-800 border-amber-200';
            case 'sold': return 'bg-slate-100 text-slate-800 border-slate-200';
            default: return 'bg-slate-100 text-slate-800 border-slate-200';
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-500 p-6 max-w-7xl mx-auto">
            {/* Header / Nav */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors font-medium"
                >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Back to Inventory
                </button>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors shadow-sm">
                        <Edit className="w-4 h-4" />
                        Edit Vehicle
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white border border-rose-200 text-rose-600 rounded-lg hover:bg-rose-50 transition-colors shadow-sm">
                        <Trash2 className="w-4 h-4" />
                        Remove
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Image Section */}
                <div className="space-y-4">
                    <div className="aspect-video bg-slate-100 rounded-2xl overflow-hidden shadow-sm relative">
                        <img
                            src={vehicle.imageUrl || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1200'}
                            alt={`${vehicle.make} ${vehicle.model}`}
                            className="w-full h-full object-cover"
                        />
                        <div className={`absolute top-4 right-4 px-3 py-1.5 rounded-lg text-xs font-bold border uppercase tracking-wider backdrop-blur-md ${getStatusColor(vehicle.status)}`}>
                            {vehicle.status || 'Unknown Status'}
                        </div>
                    </div>
                </div>

                {/* Details Section */}
                <div className="space-y-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <h1 className="text-4xl font-bold text-slate-900">{vehicle.year} {vehicle.make} {vehicle.model}</h1>
                        </div>
                        <p className="text-lg text-slate-500">{vehicle.trim || 'Standard Trim'} • {vehicle.mileage || 'New'} miles</p>
                    </div>

                    <div className="flex items-baseline gap-2 pb-6 border-b border-slate-100">
                        <span className="text-3xl font-bold text-indigo-600">
                            {vehicle.price ? `$${Number(vehicle.price).toLocaleString()}` : 'Price TBD'}
                        </span>
                        <span className="text-sm text-slate-400">Retail Price</span>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-2 text-slate-500 mb-1">
                                <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">VIN</span>
                                <span className="text-xs uppercase tracking-wider font-semibold">Vehicle ID</span>
                            </div>
                            <p className="font-mono text-slate-900 font-medium">{vehicle.vin || 'N/A'}</p>
                        </div>
                        <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div className="flex items-center gap-2 text-slate-500 mb-1">
                                <Calendar className="w-4 h-4" />
                                <span className="text-xs uppercase tracking-wider font-semibold">Stock #</span>
                            </div>
                            <p className="font-mono text-slate-900 font-medium">{vehicle.id}</p>
                        </div>
                    </div>

                    {/* Specs if available */}
                    <div className="space-y-4">
                        <h3 className="font-bold text-slate-900">Specifications</h3>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="p-3 border border-slate-100 rounded-lg text-center">
                                <p className="text-xs text-slate-500 uppercase mb-1">Acceleration</p>
                                <p className="font-semibold text-slate-900">{vehicle.acceleration || vehicle.specs?.acceleration || 'N/A'}</p>
                            </div>
                            <div className="p-3 border border-slate-100 rounded-lg text-center">
                                <p className="text-xs text-slate-500 uppercase mb-1">Range</p>
                                <p className="font-semibold text-slate-900">{vehicle.range || vehicle.specs?.range || 'N/A'}</p>
                            </div>
                            <div className="p-3 border border-slate-100 rounded-lg text-center">
                                <p className="text-xs text-slate-500 uppercase mb-1">Top Speed</p>
                                <p className="font-semibold text-slate-900">{vehicle.topSpeed || vehicle.specs?.topSpeed || 'N/A'}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                        <h4 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                            <AlertCircle className="w-4 h-4" />
                            Sales Notes
                        </h4>
                        <p className="text-sm text-blue-800">
                            Vehicle is currently on the lot. Keys are with the manager.
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default SalesVehicleDetailsPage;
