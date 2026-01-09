
import { motion } from 'framer-motion';
import { Fuel, Calendar, Gauge } from 'lucide-react';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { PremiumCard } from '../../../components/ui/PremiumCard';

interface CarProps {
    id: string;
    name: string;
    price: string;
    image: string;
    transmission?: string;
    fuel?: string;
    mileage?: string;
    rating: number;
    onClick: () => void;
}

export const AutomotiveCard = ({ car }: { car: CarProps }) => {
    return (
        <motion.div whileHover={{ y: -5 }}>
            <PremiumCard className="overflow-hidden p-0 group cursor-pointer h-full flex flex-col border border-slate-200 dark:border-slate-800 hover:border-indigo-500/30 dark:hover:border-indigo-500/30 transition-all duration-300">
                {/* Image Container */}
                <div className="relative h-52 overflow-hidden bg-slate-100 dark:bg-slate-900">
                    <img
                        src={car.image}
                        alt={car.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div className="absolute top-3 right-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                        {car.rating} ★
                    </div>
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-grow">
                    <div className="mb-4">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {car.name}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                            Luxury Sport Edition
                        </p>
                    </div>

                    <div className="grid grid-cols-3 gap-2 mb-6">
                        <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                            <Gauge className="w-4 h-4 text-slate-400 mb-1" />
                            <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">Auto</span>
                        </div>
                        <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                            <Fuel className="w-4 h-4 text-slate-400 mb-1" />
                            <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">Electric</span>
                        </div>
                        <div className="flex flex-col items-center p-2 rounded-lg bg-slate-50 dark:bg-slate-800/50 text-center">
                            <Calendar className="w-4 h-4 text-slate-400 mb-1" />
                            <span className="text-[10px] font-medium text-slate-600 dark:text-slate-300">2024</span>
                        </div>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                        <div>
                            <p className="text-xs text-slate-500 uppercase tracking-wider font-medium">Price</p>
                            <p className="text-lg font-bold text-indigo-600 dark:text-indigo-400">{car.price}</p>
                        </div>
                        <PremiumButton
                            onClick={car.onClick}
                            variant="secondary"
                            className="text-xs px-4 py-2 hover:bg-indigo-50 dark:hover:bg-slate-800 border-slate-200 dark:border-slate-700"
                        >
                            Explore
                        </PremiumButton>
                    </div>
                </div>
            </PremiumCard>
        </motion.div>
    );
};
