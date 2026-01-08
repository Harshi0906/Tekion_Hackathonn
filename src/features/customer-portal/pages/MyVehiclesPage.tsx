import { motion } from 'framer-motion';

const MyVehiclesPage = () => {
    // Mock data for bought cars
    const myCars = [
        {
            id: 'car-001',
            model: 'Tesla Model 3 Long Range',
            year: 2023,
            color: 'Deep Blue Metallic',
            vin: '5YJ3E1EA0KF******',
            purchaseDate: '2023-05-15',
            status: 'Active',
            mileage: '12,450 miles',
            warrantyStatus: 'Valid until May 2027',
            imageUrl: 'https://images.unsplash.com/photo-1536700503339-1e4b06520771?auto=format&fit=crop&q=80&w=1600',
            specs: {
                range: '333 mi',
                topSpeed: '145 mph',
                acceleration: '4.2s 0-60',
                drivetrain: 'Dual Motor AWD'
            },
            nextService: 'Oct 24, 2024'
        },
        {
            id: 'car-002',
            model: 'BMW X5 xDrive45e',
            year: 2021,
            color: 'Mineral White',
            vin: '5UXTA6C03M9******',
            purchaseDate: '2021-08-20',
            status: 'Sold',
            mileage: '45,200 miles',
            warrantyStatus: 'Expired',
            imageUrl: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=1600',
            specs: {
                range: '30 mi (Electric)',
                topSpeed: '146 mph',
                acceleration: '5.3s 0-60',
                drivetrain: 'AWD'
            },
            nextService: 'N/A'
        }
    ];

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
                                    src={car.imageUrl}
                                    alt={car.model}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className={`px-2.5 py-0.5 rounded text-xs font-medium uppercase tracking-wide backdrop-blur-md shadow-sm border ${car.status === 'Active'
                                            ? 'border-green-200/50 text-green-800 bg-green-50/90'
                                            : 'border-slate-200/50 text-slate-800 bg-slate-50/90'
                                        }`}>
                                        {car.status}
                                    </span>
                                </div>
                            </div>

                            {/* Content - Right Side */}
                            <div className="w-full md:w-2/3 p-6 md:p-8 flex flex-col justify-between">
                                {/* Header */}
                                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4 mb-6">
                                    <div>
                                        <h2 className="text-2xl font-semibold text-slate-900 dark:text-white tracking-tight">
                                            {car.model}
                                        </h2>
                                        <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm">
                                            {car.year} <span className="mx-2 text-slate-300">|</span> {car.color} <span className="mx-2 text-slate-300">|</span> <span className="font-mono text-xs">{car.vin}</span>
                                        </p>
                                    </div>
                                    <div className="text-left md:text-right">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Purchased</p>
                                        <p className="text-slate-700 dark:text-slate-300 font-medium">{new Date(car.purchaseDate).toLocaleDateString()}</p>
                                    </div>
                                </div>

                                {/* Main Stats */}
                                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 py-4 border-t border-b border-slate-100 dark:border-slate-800">
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Mileage</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white">{car.mileage}</p>
                                    </div>
                                    <div className="hidden lg:block">
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Warranty</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white truncate" title={car.warrantyStatus}>{car.warrantyStatus}</p>
                                    </div>
                                    <div >
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Next Service</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white">{car.nextService}</p>
                                    </div>
                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Range</p>
                                        <p className="text-lg font-medium text-slate-900 dark:text-white">{car.specs.range}</p>
                                    </div>
                                </div>
                                {/* Mobile View Warranty (visible only on small screens) */}
                                <div className="lg:hidden mt-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">Warranty</p>
                                    <p className="text-lg font-medium text-slate-900 dark:text-white">{car.warrantyStatus}</p>
                                </div>


                                {/* Technical Specs Footer */}
                                <div className="pt-4 mt-2 flex flex-wrap gap-x-8 gap-y-2">
                                    <div className="flex items-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Power:</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white ml-2">{car.specs.drivetrain}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">Top Speed:</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white ml-2">{car.specs.topSpeed}</span>
                                    </div>
                                    <div className="flex items-center">
                                        <span className="text-sm text-slate-500 dark:text-slate-400">0-60:</span>
                                        <span className="text-sm font-medium text-slate-900 dark:text-white ml-2">{car.specs.acceleration}</span>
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
