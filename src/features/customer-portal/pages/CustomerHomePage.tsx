
import { useState } from 'react';
import { HeroSection } from '../components/HeroSection';
import { CarGrid } from '../components/CarGrid';
import { NewsPanel } from '../components/NewsPanel';
import { allCars as cars } from '../../../data/cars';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CustomerHomePage = () => {




    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const openCarDetails = (car: typeof cars[0]) => {
        window.open(`/customer-portal/vehicle/${car.id}`, '_blank');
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
                        <h2 className="text-2xl font-bold text-slate-900 ">Featured Vehicles</h2>
                        <span className="text-sm text-slate-500">
                            Showing {currentCars.length} of {cars.length} cars
                        </span>
                    </div>

                    <div className="space-y-8">
                        <CarGrid
                            cars={currentCars.map(c => ({ ...c, description: c.description || '' }))}
                            onCarClick={(car) => openCarDetails(car as any)}
                        />

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center gap-4 pt-4 border-t border-slate-200 ">
                                <button
                                    onClick={() => handlePageChange(p => p - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-full hover:bg-slate-100  disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5 text-slate-600 " />
                                </button>

                                <div className="flex gap-2">
                                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                                        <button
                                            key={page}
                                            onClick={() => setCurrentPage(page)}
                                            className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${currentPage === page
                                                ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                                                : 'text-slate-600  hover:bg-slate-100'
                                                }`}
                                        >
                                            {page}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    onClick={() => handlePageChange(p => p + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-full hover:bg-slate-100  disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5 text-slate-600 " />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Column: News Panel (40%) */}
                <div className="lg:w-[40%] space-y-8">
                    <div className="flex items-center justify-between h-[32px]"> {/* Match height of left header buttons/text */}
                        <div className="flex items-center gap-2">
                            <h2 className="text-2xl font-bold text-slate-900 ">Industry Insights</h2>
                        </div>
                        <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full animate-pulse">
                            LIVE
                        </span>
                    </div>
                    <NewsPanel />
                </div>
            </div>

            {/* Car Details Modal (Reuse existing modal logic) */}


        </div>
    );
};

export default CustomerHomePage;
