import { useState, useEffect } from 'react';
import { Search, Plus, Edit, Trash2, X, Save } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { vehicleApi, Vehicle } from '../../customer-portal/services/vehicleApi';

const InventoryManagementPage = () => {
    const navigate = useNavigate();
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
    const [formData, setFormData] = useState<Partial<Vehicle>>({
        name: '',
        make: '',
        model: '',
        year: new Date().getFullYear(),
        price: 0,
        status: 'AVAILABLE',
        primaryImageUrl: '',
        acceleration: '',
        topSpeed: '',
        range: '',
        batteryCapacity: '',
        chargingSpeed: '',
        drivetrain: '',
        motorType: 'Electric',
        basicWarranty: '',
        batteryWarranty: '',
        description: ''
    });

    useEffect(() => {
        fetchVehicles();
    }, []);

    const fetchVehicles = async () => {
        try {
            setLoading(true);
            const data = await vehicleApi.getAllVehicles();
            setVehicles(data);
        } catch (error) {
            console.error("Error fetching inventory:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleOpenModal = (vehicle?: Vehicle) => {
        if (vehicle) {
            setEditingVehicle(vehicle);
            setFormData({ ...vehicle });
        } else {
            setEditingVehicle(null);
            setFormData({
                name: '',
                make: '',
                model: '',
                year: new Date().getFullYear(),
                price: 0,
                status: 'AVAILABLE',
                primaryImageUrl: '',
                acceleration: '',
                topSpeed: '',
                range: '',
                batteryCapacity: '',
                chargingSpeed: '',
                drivetrain: '',
                motorType: 'Electric',
                basicWarranty: '',
                batteryWarranty: '',
                description: ''
            });
        }
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingVehicle(null);
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: name === 'price' || name === 'year' ? Number(value) : value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (editingVehicle) {
                await vehicleApi.updateVehicle(editingVehicle.id, formData);
            } else {
                await vehicleApi.createVehicle(formData);
            }
            handleCloseModal();
            fetchVehicles();
        } catch (error) {
            console.error("Failed to save vehicle", error);
            alert("Failed to save vehicle");
        }
    };

    const handleDelete = async (id: string) => {
        if (window.confirm("Are you sure you want to delete this vehicle?")) {
            try {
                await vehicleApi.deleteVehicle(id);
                fetchVehicles();
            } catch (error) {
                console.error("Failed to delete vehicle", error);
                alert("Failed to delete vehicle");
            }
        }
    };

    const getStatusBadge = (status: string) => {
        const styles = {
            'AVAILABLE': 'bg-green-50 text-green-700 border-green-200',
            'RESERVED': 'bg-amber-50 text-amber-700 border-amber-200',
            'SOLD': 'bg-slate-100 text-slate-600 border-slate-200'
        };
        return styles[status as keyof typeof styles] || styles.AVAILABLE;
    };

    const filteredVehicles = vehicles.filter(v =>
        (v.model || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (v.make || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
        (v.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Inventory Management</h1>
                    <p className="text-slate-500 mt-1">Manage vehicle stock and pricing</p>
                </div>
                <div className="flex gap-3">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Search inventory..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 pr-4 py-2.5 rounded-lg border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                        />
                    </div>
                    <button
                        onClick={() => handleOpenModal()}
                        className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium text-sm flex items-center gap-2 transition-colors shadow-sm"
                    >
                        <Plus className="h-4 w-4" />
                        Add Vehicle
                    </button>
                </div>
            </div>

            {/* Vehicle Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map((car) => (
                    <div key={car.id}>
                        <PremiumCard className="overflow-hidden p-0 h-full flex flex-col group hover:shadow-lg transition-all duration-300">
                            {/* Vehicle Image */}
                            <div className="relative h-52 bg-slate-100 overflow-hidden">
                                <img
                                    src={car.primaryImageUrl || 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800'}
                                    alt={`${car.make} ${car.model}`}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute top-3 right-3">
                                    <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold border ${getStatusBadge(car.status)} backdrop-blur-sm bg-white/90`}>
                                        {car.status}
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
                                    <h3 className="font-bold text-lg text-slate-900 mb-1 line-clamp-1">
                                        {car.name || `${car.year} ${car.make} ${car.model}`}
                                    </h3>
                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                        <span>{car.year}</span>
                                        <span className="w-1 h-1 bg-slate-400 rounded-full"></span>
                                        <span>{car.mileage || '0 mi'}</span>
                                    </div>
                                </div>

                                {/* Price and Actions */}
                                <div className="mt-auto pt-4 border-t border-slate-100">
                                    <div className="flex justify-between items-center mb-3">
                                        <div>
                                            <p className="text-xs text-slate-500 mb-0.5">Price</p>
                                            <h4 className="text-xl font-bold text-indigo-600">
                                                ${car.price?.toLocaleString() || 'N/A'}
                                            </h4>
                                        </div>
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => handleOpenModal(car)}
                                            className="flex-1 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors flex items-center justify-center gap-1"
                                        >
                                            <Edit className="w-4 h-4" />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => handleDelete(car.id)}
                                            className="flex-1 px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50 rounded-lg transition-colors flex items-center justify-center gap-1"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </PremiumCard>
                    </div>
                ))}
            </div>

            {filteredVehicles.length === 0 && !loading && (
                <div className="text-center py-12 text-slate-500">
                    No vehicles found. Click "Add Vehicle" to create one.
                </div>
            )}

            {/* Add/Edit Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
                    <div className="bg-white rounded-2xl shadow-xl w-full max-w-4xl max-h-[90vh] overflow-hidden animate-in zoom-in-95 duration-200">
                        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/50">
                            <h2 className="text-lg font-bold text-slate-900">
                                {editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}
                            </h2>
                            <button onClick={handleCloseModal} className="text-slate-400 hover:text-slate-600 transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                            <div className="space-y-6">
                                {/* Basic Information */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Basic Information</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Vehicle Name</label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={formData.name}
                                                onChange={handleInputChange}
                                                placeholder="e.g. Porsche Taycan"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Make</label>
                                            <input
                                                type="text"
                                                name="make"
                                                value={formData.make}
                                                onChange={handleInputChange}
                                                placeholder="e.g. Porsche"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Model</label>
                                            <input
                                                type="text"
                                                name="model"
                                                value={formData.model}
                                                onChange={handleInputChange}
                                                placeholder="e.g. Taycan"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Year</label>
                                            <input
                                                type="number"
                                                name="year"
                                                value={formData.year}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Price ($)</label>
                                            <input
                                                type="number"
                                                name="price"
                                                value={formData.price}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Status</label>
                                            <select
                                                name="status"
                                                value={formData.status}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            >
                                                <option value="AVAILABLE">Available</option>
                                                <option value="RESERVED">Reserved</option>
                                                <option value="SOLD">Sold</option>
                                            </select>
                                        </div>
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Primary Image URL</label>
                                            <input
                                                type="url"
                                                name="primaryImageUrl"
                                                value={formData.primaryImageUrl}
                                                onChange={handleInputChange}
                                                placeholder="https://..."
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                                required
                                            />
                                        </div>
                                        <div className="col-span-2">
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Description</label>
                                            <textarea
                                                name="description"
                                                value={formData.description}
                                                onChange={handleInputChange}
                                                rows={3}
                                                placeholder="Vehicle description..."
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Performance Specs */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Performance</h3>
                                    <div className="grid grid-cols-3 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">0-60 mph</label>
                                            <input
                                                type="text"
                                                name="acceleration"
                                                value={formData.acceleration}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 2.6s"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Top Speed</label>
                                            <input
                                                type="text"
                                                name="topSpeed"
                                                value={formData.topSpeed}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 161 mph"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Range</label>
                                            <input
                                                type="text"
                                                name="range"
                                                value={formData.range}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 246 mi"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* EV/Battery */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">EV Architecture</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Battery Capacity</label>
                                            <input
                                                type="text"
                                                name="batteryCapacity"
                                                value={formData.batteryCapacity}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 100 kWh"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Charging Speed</label>
                                            <input
                                                type="text"
                                                name="chargingSpeed"
                                                value={formData.chargingSpeed}
                                                onChange={handleInputChange}
                                                placeholder="e.g. Up to 250 kW"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                    </div>
                                </div>

                                {/* Technical */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Technical Details</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Drivetrain</label>
                                            <input
                                                type="text"
                                                name="drivetrain"
                                                value={formData.drivetrain}
                                                onChange={handleInputChange}
                                                placeholder="e.g. Dual Motor AWD"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Motor Type</label>
                                            <select
                                                name="motorType"
                                                value={formData.motorType}
                                                onChange={handleInputChange}
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            >
                                                <option value="Electric">Electric</option>
                                                <option value="Hybrid">Hybrid</option>
                                                <option value="Gasoline">Gasoline</option>
                                                <option value="Diesel">Diesel</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>

                                {/* Warranty */}
                                <div>
                                    <h3 className="text-sm font-bold text-slate-900 mb-3 uppercase tracking-wider">Warranty</h3>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Basic Warranty</label>
                                            <input
                                                type="text"
                                                name="basicWarranty"
                                                value={formData.basicWarranty}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 4 years or 50,000 mi"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                        <div>
                                            <label className="text-xs font-semibold text-slate-500 uppercase">Battery Warranty</label>
                                            <input
                                                type="text"
                                                name="batteryWarranty"
                                                value={formData.batteryWarranty}
                                                onChange={handleInputChange}
                                                placeholder="e.g. 8 years or 150,000 mi"
                                                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none mt-1"
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-end gap-3 pt-6 mt-6 border-t border-slate-100">
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-lg transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-md transition-all active:scale-95"
                                >
                                    <Save className="w-4 h-4" />
                                    Save Vehicle
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default InventoryManagementPage;
