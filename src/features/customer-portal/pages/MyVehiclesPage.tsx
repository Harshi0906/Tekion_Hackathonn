import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import api from '../../../lib/api';
import { Car as CarIcon, Loader2, AlertCircle } from 'lucide-react';

const MyVehiclesPage = () => {
    const user = useSelector((state: RootState) => state.auth.user);
    const [myCars, setMyCars] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchVehicles = async () => {
            if (!user?.id) return;
            try {
                const response = await api.get(`/vehicles/customer/${user.id}`);
                setMyCars(response.data);
            } catch (err: any) {
                console.error("Failed to fetch vehicles:", err);
                setError("Unable to load your garage. Please try again later.");
            } finally {
                setIsLoading(false);
            }
        };

        fetchVehicles();
    }, [user?.id]);

    if (isLoading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-slate-500">
                <Loader2 className="w-12 h-12 animate-spin mb-4 text-indigo-500" />
                <p className="text-lg font-medium">Opening your garage doors...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] text-center p-6">
                <AlertCircle className="w-16 h-16 text-rose-500 mb-4" />
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Something went wrong</h2>
                <p className="text-slate-500 dark:text-slate-400 max-w-md">{error}</p>
            </div>
        );
    }

    if (myCars.length === 0) {
        return (
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex items-end justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
                    <div>
                        <h1 className="text-3xl font-light text-slate-900 dark:text-white">My Garage</h1>
                        <p className="text-slate-500 dark:text-slate-400 mt-1">Vehicle Fleet Management</p>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-slate-900 rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800">
                    <CarIcon className="w-16 h-16 text-slate-300 dark:text-slate-700 mb-4" />
                    <h2 className="text-xl font-semibold text-slate-900 dark:text-white">Your garage is empty</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">You haven't purchased any vehicles yet.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-end justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
                <div>
                    <h1 className="text-3xl font-light text-slate-900 dark:text-white">
                        My Garage
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-1">
                        Vehicle Fleet Management
                    </p>
                </div>
            </div>

            <div className="grid gap-6">
                {myCars.map((car, index) => (
                    <motion.div
                        key={car.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white dark:bg-slate-900 rounded-lg border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                        <div className="flex flex-col md:flex-row">
                            {/* Car Image - Left Side on Desktop */}
                            <div className="w-full md:w-1/3 aspect-video md:aspect-auto relative overflow-hidden bg-slate-100">
                                <img
                                    src={car.imageUrl || 'https://images.unsplash.com/photo-1542362567-b052c1f2b74f?auto=format&fit=crop&q=80&w=1600'}
                                    alt={car.model}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className={`px-2.5 py-0.5 rounded text-xs font-medium uppercase tracking-wide backdrop-blur-md shadow-sm border ${car.status === 'Active'
                                        ? 'border-green-200/50 text-green-800 bg-green-50/90'
                                        : 'border-slate-200/50 text-slate-800 bg-slate-50/90'
                                        }`}>
                                        {car.status || 'Active'}
                                    </span>
                                </div>
                            </div>

                            {/* Content - Right Side */}
                            <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
                                {/* Header */}
                                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-6">
                                    <div>
                                        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
                                            {car.make} {car.model}
                                        </h2>
                                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                                            {car.year} <span className="mx-2 text-slate-300">|</span> {car.color} <span className="mx-2 text-slate-300">|</span> <span className="font-mono text-xs">{car.vin}</span>
                                        </p>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Purchased</p>
                                        <p className="text-slate-700 dark:text-slate-300 font-medium">{car.purchaseDate ? new Date(car.purchaseDate).toLocaleDateString() : 'N/A'}</p>
                                    </div>
                                </div>

                                {/* Main Stats */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4 border-t border-b border-slate-100 dark:border-slate-800">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Mileage</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white">{car.mileage || 'N/A'}</p>
                                    </div>
                                    <div className="hidden lg:block">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Warranty</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white truncate" title={car.warrantyStatus}>{car.warrantyStatus || 'N/A'}</p>
                                    </div>
                                    <div >
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Next Service</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white">{car.nextService || 'N/A'}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Range</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white">{car.range || 'N/A'}</p>
                                    </div>
                                </div>

                                {/* Mobile View Warranty (visible only on small screens) */}
                                <div className="lg:hidden mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Warranty</p>
                                    <p className="text-lg font-medium text-slate-900 dark:text-white">{car.warrantyStatus || 'N/A'}</p>
                                </div>

                                {/* Technical Specs Footer */}
                                <div className="pt-4 mt-2 flex flex-wrap gap-x-8 gap-y-2">
                                    <div className="flex items-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Power:</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white ml-2">{car.drivetrain || 'N/A'}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Top Speed:</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white ml-2">{car.topSpeed || 'N/A'}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">0-60:</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white ml-2">{car.acceleration || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MyVehiclesPage;
