import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Gauge, Zap, Battery, ChevronLeft, ChevronRight, Heart, Calendar, Search } from 'lucide-react';
import { useDispatch, useSelector } from 'react-redux';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { toggleWishlist } from '../../wishlist/wishlistSlice';
import { RootState } from '../../../store';
import { BookingModal } from '../components/BookingModal';

// Helper to generate mock cars
const generateCars = () => {
    const baseCars = [
        {
            name: 'Tesla Model S Plaid',
            price: 89990,
            baseImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
            rating: 4.9,
            specs: { range: '396 mi', acceleration: '1.99s', topSpeed: '200 mph' },
            description: "The quickest accelerating car in production today. 1,020 horsepower."
        },
        {
            name: 'Porsche Taycan',
            price: 92550,
            baseImage: 'https://images.unsplash.com/photo-1614200187524-dc411a4731ac?auto=format&fit=crop&q=80&w=800',
            rating: 4.8,
            specs: { range: '246 mi', acceleration: '2.6s', topSpeed: '161 mph' },
            description: "Pure emotion and maximum driving pleasure. The Taycan is ready for the future."
        },
        {
            name: 'Mercedes EQS',
            price: 104400,
            baseImage: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800',
            rating: 4.7,
            specs: { range: '350 mi', acceleration: '4.1s', topSpeed: '130 mph' },
            description: "S-Class luxury with electric architecture."
        },
        {
            name: 'Audi e-tron GT',
            price: 106500,
            baseImage: 'https://images.unsplash.com/photo-1617042858100-36de91cc308a?auto=format&fit=crop&q=80&w=800',
            rating: 4.8,
            specs: { range: '238 mi', acceleration: '3.1s', topSpeed: '152 mph' },
            description: "Electric performance that inspires."
        },
        {
            name: 'BMW i4 M50',
            price: 69900,
            baseImage: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
            rating: 4.6,
            specs: { range: '270 mi', acceleration: '3.7s', topSpeed: '140 mph' },
            description: "The first purely electric Gran Coupé from BMW M."
        },
        {
            name: 'Lucid Air Dream',
            price: 169000,
            baseImage: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=800',
            rating: 4.9,
            specs: { range: '520 mi', acceleration: '2.5s', topSpeed: '168 mph' },
            description: "Longest range, fastest charging luxury electric car in the world."
        }
    ];

    return Array.from({ length: 12 }).map((_, i) => {
        const base = baseCars[i % baseCars.length];
        return {
            id: i + 1,
            name: `${base.name} ${i >= baseCars.length ? '(Certified Pre-Owned)' : ''}`,
            price: `$${(base.price + (i * 1000)).toLocaleString()}`,
            images: [
                base.baseImage,
                'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800'
            ],
            rating: base.rating,
            specs: base.specs,
            description: base.description
        };
    });
};

const cars = generateCars();

const RecommendationPage = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

    // UI States
    const [selectedCar, setSelectedCar] = useState<typeof cars[0] | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const [bookingModal, setBookingModal] = useState<{ isOpen: boolean; type: 'test-drive' | 'visit' }>({ isOpen: false, type: 'visit' });

    const filteredCars = useMemo(() => {
        return cars.filter(car =>
            car.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const openCarDetails = (car: typeof cars[0]) => {
        setSelectedCar(car);
        setCurrentImageIndex(0);
    };

    const nextImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (selectedCar) {
            setCurrentImageIndex((prev) => (prev + 1) % selectedCar.images.length);
        }
    };

    const prevImage = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        if (selectedCar) {
            setCurrentImageIndex((prev) => (prev - 1 + selectedCar.images.length) % selectedCar.images.length);
        }
    };

    const handleWishlist = (car: typeof cars[0], e?: React.MouseEvent) => {
        e?.stopPropagation();
        dispatch(toggleWishlist({
            id: car.id,
            name: car.name,
            price: car.price,
            image: car.images[0],
            rating: car.rating
        }));
    };

    const isWishlisted = (id: number) => wishlistItems.some(item => item.id === id);

    return (
        <div className="space-y-8">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Browse Inventory</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Discover our premium collection of {cars.length} vehicles</p>
                </div>
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                    <input
                        type="text"
                        placeholder="Search cars..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                    />
                </div>
            </div>

            {/* Car Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCars.map((car, idx) => (
                    <motion.div
                        key={car.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: Math.min(idx * 0.05, 0.5) }} // Cap delay for large lists
                        whileHover={{ y: -5 }}
                    >
                        <PremiumCard className="overflow-hidden p-0 h-full flex flex-col group cursor-pointer border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 dark:hover:border-indigo-500/50 transition-colors"
                            onClick={() => openCarDetails(car)}
                        >
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={car.images[0]}
                                    alt={car.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-3 right-3 flex gap-2">
                                    <button
                                        onClick={(e) => handleWishlist(car, e)}
                                        className={`p-2 rounded-full backdrop-blur-md shadow-lg transition-colors ${isWishlisted(car.id)
                                            ? 'bg-rose-500 text-white'
                                            : 'bg-white/90 text-slate-400 hover:text-rose-500'
                                            }`}
                                    >
                                        <Heart className={`w-4 h-4 ${isWishlisted(car.id) ? 'fill-current' : ''}`} />
                                    </button>
                                </div>
                                <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md px-2 py-1 rounded-lg flex items-center">
                                    <Star className="w-3 h-3 text-amber-500 fill-amber-500 mr-1" />
                                    <span className="text-xs font-bold text-white">{car.rating}</span>
                                </div>
                            </div>
                            <div className="p-4 flex flex-col flex-grow">
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1 truncate">{car.name}</h3>
                                <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">{car.price}</p>

                                <div className="mt-auto flex gap-2">
                                    <PremiumButton
                                        variant="secondary"
                                        className="flex-1 text-xs py-2 h-auto"
                                        onClick={(e) => { e.stopPropagation(); openCarDetails(car); }}
                                    >
                                        Details
                                    </PremiumButton>
                                </div>
                            </div>
                        </PremiumCard>
                    </motion.div>
                ))}
            </div>

            {/* Car Details Modal with Image Slider */}
            <AnimatePresence>
                {selectedCar && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                            onClick={() => setSelectedCar(null)}
                        />
                        <motion.div
                            layoutId={`card-${selectedCar.id}`}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            className="bg-white dark:bg-slate-900 w-full max-w-5xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl relative z-10 grid grid-cols-1 lg:grid-cols-2"
                        >
                            <button
                                onClick={() => setSelectedCar(null)}
                                className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors z-30 backdrop-blur-md lg:hidden"
                            >
                                <X className="w-5 h-5" />
                            </button>

                            {/* Left: Image Slider */}
                            <div className="relative h-64 lg:h-full bg-black flex items-center justify-center overflow-hidden">
                                <AnimatePresence mode='wait'>
                                    <motion.img
                                        key={currentImageIndex}
                                        src={selectedCar.images[currentImageIndex]}
                                        alt={selectedCar.name}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="w-full h-full object-cover"
                                    />
                                </AnimatePresence>

                                {/* Navigation Arrows */}
                                <button
                                    className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors"
                                    onClick={prevImage}
                                >
                                    <ChevronLeft className="w-6 h-6" />
                                </button>
                                <button
                                    className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-black/20 hover:bg-black/40 backdrop-blur-md rounded-full text-white transition-colors"
                                    onClick={nextImage}
                                >
                                    <ChevronRight className="w-6 h-6" />
                                </button>

                                {/* Dots Indicator */}
                                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
                                    {selectedCar.images.map((_, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentImageIndex(idx)}
                                            className={`w-2 h-2 rounded-full transition-all ${idx === currentImageIndex ? 'bg-white w-6' : 'bg-white/50 hover:bg-white/80'}`}
                                        />
                                    ))}
                                </div>
                            </div>

                            {/* Right: Details Scrollable Content */}
                            <div className="flex flex-col h-full max-h-[60vh] lg:max-h-full overflow-y-auto bg-white dark:bg-slate-900 relative">
                                <div className="p-8 flex-grow">
                                    <div className="flex justify-between items-start mb-6">
                                        <div>
                                            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">{selectedCar.name}</h2>
                                            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{selectedCar.price}</p>
                                        </div>
                                        <button
                                            onClick={() => setSelectedCar(null)}
                                            className="p-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 rounded-full transition-colors hidden lg:block"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>

                                    {/* Specs */}
                                    <div className="grid grid-cols-3 gap-3 mb-8">
                                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex flex-col items-center text-center border border-slate-100 dark:border-slate-700">
                                            <Zap className="w-5 h-5 text-indigo-500 mb-2" />
                                            <span className="text-xs text-slate-500 uppercase tracking-wider">0-60</span>
                                            <span className="font-bold text-slate-900 dark:text-white">{selectedCar.specs.acceleration}</span>
                                        </div>
                                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex flex-col items-center text-center border border-slate-100 dark:border-slate-700">
                                            <Battery className="w-5 h-5 text-emerald-500 mb-2" />
                                            <span className="text-xs text-slate-500 uppercase tracking-wider">Range</span>
                                            <span className="font-bold text-slate-900 dark:text-white">{selectedCar.specs.range}</span>
                                        </div>
                                        <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl flex flex-col items-center text-center border border-slate-100 dark:border-slate-700">
                                            <Gauge className="w-5 h-5 text-rose-500 mb-2" />
                                            <span className="text-xs text-slate-500 uppercase tracking-wider">Top Speed</span>
                                            <span className="font-bold text-slate-900 dark:text-white">{selectedCar.specs.topSpeed}</span>
                                        </div>
                                    </div>

                                    <div className="prose dark:prose-invert">
                                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Vehicle Overview</h4>
                                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                                            {selectedCar.description} Experience the future of driving with this exceptional vehicle, featuring state-of-the-art engineering and premium comfort.
                                        </p>
                                    </div>
                                </div>

                                {/* Sticky Footer Actions */}
                                <div className="p-6 border-t border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky bottom-0">
                                    <div className="flex gap-4">
                                        <PremiumButton className="flex-1 py-4" onClick={() => setBookingModal({ isOpen: true, type: 'visit' })}>
                                            <Calendar className="w-4 h-4 mr-2" />
                                            Schedule Visit
                                        </PremiumButton>
                                        <PremiumButton className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-700 border-emerald-500 shadow-emerald-500/20"
                                            onClick={() => {
                                                navigate(`payment/${selectedCar.id}`, { state: { car: selectedCar } });
                                            }}
                                        >
                                            Buy Now
                                        </PremiumButton>
                                        <button
                                            onClick={(e) => handleWishlist(selectedCar, e)}
                                            className={`p-4 rounded-xl border border-slate-200 dark:border-slate-700 hover:border-rose-500/50 group transition-all ${isWishlisted(selectedCar.id)
                                                ? 'bg-rose-50 dark:bg-rose-900/20 text-rose-500'
                                                : 'hover:bg-rose-50 dark:hover:bg-rose-900/10'
                                                }`}
                                        >
                                            <Heart className={`w-6 h-6 ${isWishlisted(selectedCar.id) ? 'fill-current text-rose-500' : 'text-slate-400 group-hover:text-rose-500'}`} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            <BookingModal
                isOpen={bookingModal.isOpen}
                onClose={() => setBookingModal({ ...bookingModal, isOpen: false })}
                type={bookingModal.type}
                carName={selectedCar?.name}
            />
        </div>
    );
};

export default RecommendationPage;
