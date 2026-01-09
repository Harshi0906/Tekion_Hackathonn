
import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { CarGrid } from '../components/CarGrid';
import { NewsPanel } from '../components/NewsPanel';
import { allCars as cars } from '../../../data/cars';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Zap, Battery, Gauge, Calendar } from 'lucide-react';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { BookingModal } from '../components/BookingModal';
import { useNavigate } from 'react-router-dom';

const CustomerHomePage = () => {
    const [selectedCar, setSelectedCar] = useState<typeof cars[0] | null>(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [bookingModal, setBookingModal] = useState<{ isOpen: boolean; type: 'test-drive' | 'visit' }>({ isOpen: false, type: 'visit' });
    const navigate = useNavigate();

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

    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 6;
    const totalPages = Math.ceil(cars.length / itemsPerPage);

    const currentCars = cars.slice(
        (currentPage - 1) * itemsPerPage,
        currentPage * itemsPerPage
    );

    const handlePageChange = (pageFn: (prev: number) => number) => {
        setCurrentPage(prev => {
            const newPage = pageFn(prev);
            return Math.max(1, Math.min(newPage, totalPages));
        });
    };

    return (
        <div className="space-y-8">
            <HeroSection />

            <div className="flex flex-col lg:flex-row gap-8">


                {/* Left Column: Car Grid (60%) */}
                <div className="lg:w-[60%] space-y-8">
                    <div className="flex items-center justify-between">
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Featured Vehicles</h2>
                        <span className="text-sm text-slate-500">
                            Showing {currentCars.length} of {cars.length} cars
                        </span>
                    </div>

                    <div className="space-y-8">
                        <CarGrid
                            cars={currentCars.map(c => ({ ...c, description: c.description || '' }))}
                            onCarClick={openCarDetails}
                        />

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
                                <button
                                    onClick={() => handlePageChange(p => p - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                                </button>

                                <div className="flex gap-2">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${currentPage === page
                                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-none'
                                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handlePageChange(p => p + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5 text-slate-600 dark:text-slate-400" />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: News Panel (40%) */}
                <div className="lg:w-[40%] space-y-8">
                    <div className="flex items-center justify-between h-[32px]"> {/* Match height of left header buttons/text */}
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Industry Insights</h2>
                        </div>
                        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full animate-pulse">
                            LIVE
                        </span>
                    </div>
                    <NewsPanel />
                </div>
            </div>

            {/* Car Details Modal (Reuse existing modal logic) */}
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
                                    {/* Content similar to existing modal */}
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
                                            {selectedCar.description}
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
                carId={selectedCar?.id}
            />

        </div>
    );
};

export default CustomerHomePage;
