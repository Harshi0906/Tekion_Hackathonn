import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import { toggleWishlist, fetchWishlist } from '../../wishlist/wishlistSlice';
import { motion } from 'framer-motion';
import { X, Calendar, ChevronLeft, Heart } from 'lucide-react';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { AutomotiveCard } from '../components/AutomotiveCard';
import { useState, useEffect } from 'react';
import { vehicleApi, Vehicle } from '../services/vehicleApi';

const CarDetailsPage = () => {
    const { carId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch<AppDispatch>();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

    const [selectedCar, setSelectedCar] = useState<Vehicle | null>(null);
    const [relatedCars, setRelatedCars] = useState<Vehicle[]>([]);
    const [loading, setLoading] = useState(true);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);
    const [isLightboxOpen, setIsLightboxOpen] = useState(false);

    // Fetch vehicle data and related cars
    useEffect(() => {
        const fetchData = async () => {
            if (!carId) return;
            try {
                setLoading(true);
                const vehicle = await vehicleApi.getVehicleById(carId);
                setSelectedCar(vehicle);

                // Fetch related cars (same make or status AVAILABLE, excluding current)
                const allVehicles = await vehicleApi.getAllVehicles('AVAILABLE');
                const related = allVehicles
                    .filter(v => v.id !== carId)
                    .slice(0, 3);
                setRelatedCars(related);
            } catch (error) {
                console.error("Error fetching vehicle:", error);
                setSelectedCar(null);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
        dispatch(fetchWishlist());
    }, [carId, dispatch]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mb-4"></div>
                <p className="text-slate-600">Loading vehicle details...</p>
            </div>
        );
    }

    if (!selectedCar) {
        return (
            <div className="flex flex-col items-center justify-center min-h-screen">
                <h2 className="text-2xl font-bold text-slate-900 mb-4">Car not found</h2>
                <PremiumButton onClick={() => navigate(-1)}>Go Back</PremiumButton>
            </div>
        );
    }

    const images = selectedCar.imageUrls || [selectedCar.primaryImageUrl] || [];
    const displayPrice = typeof selectedCar.price === 'number' ? selectedCar.price : parseFloat(String(selectedCar.price).replace(/[^0-9.]/g, ''));
    const originalPrice = selectedCar.originalPrice || (selectedCar.discountPercentage ? displayPrice / (1 - selectedCar.discountPercentage / 100) : displayPrice * 1.25);
    const discount = selectedCar.discountPercentage || 25;

    return (
        <div className="min-h-screen bg-white font-sans">
            <div className="max-w-7xl mx-auto p-6 lg:p-12">
                <button
                    onClick={() => navigate('/customer-portal')}
                    className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors mb-6 font-medium"
                >
                    <ChevronLeft className="w-5 h-5 mr-1" />
                    Back to Showroom
                </button>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
                    {/* Left: Gallery Section */}
                    <div className="flex-1 w-full max-w-lg lg:max-w-none">
                        {/* Main Image */}
                        <div
                            className="relative aspect-square bg-slate-100 rounded-2xl overflow-hidden cursor-pointer mb-8"
                            onClick={() => setIsLightboxOpen(true)}
                        >
                            <motion.img
                                layoutId={`main-image-${selectedCar.id}`}
                                src={images[currentImageIndex] || selectedCar.primaryImageUrl}
                                alt={selectedCar.name}
                                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                            />
                            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold shadow-sm lg:hidden">
                                Tap to zoom
                            </div>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    dispatch(toggleWishlist({
                                        id: selectedCar.id,
                                        name: selectedCar.name,
                                        price: `$${displayPrice.toLocaleString()}`,
                                        image: selectedCar.primaryImageUrl,
                                        rating: selectedCar.averageRating || 5
                                    }));
                                }}
                                className="absolute top-4 right-4 p-3 rounded-full bg-white/90 backdrop-blur-md shadow-sm hover:bg-white transition-all group z-10"
                            >
                                <Heart
                                    className={`w-5 h-5 transition-colors ${wishlistItems.some(item => item.id === selectedCar.id)
                                        ? 'fill-rose-500 text-rose-500'
                                        : 'text-slate-400 group-hover:text-rose-500'
                                        }`}
                                />
                            </button>
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="grid grid-cols-4 gap-6">
                                {images.map((img, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        className={`relative aspect-square rounded-xl overflow-hidden cursor-pointer transition-all ${idx === currentImageIndex
                                            ? 'ring-2 ring-indigo-500 ring-offset-2 opacity-100'
                                            : 'hover:opacity-60'
                                            }`}
                                    >
                                        <img src={img} alt={`View ${idx + 1}`} className={`w-full h-full object-cover ${idx === currentImageIndex ? 'opacity-50' : ''}`} />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right: Product Info Section */}
                    <div className="flex-1 w-full space-y-8">
                        <div>
                            <h3 className="text-indigo-600 font-bold text-sm tracking-widest uppercase mb-4">
                                TEKO AUTOMOTIVE
                            </h3>
                            <h1 className="text-4xl lg:text-5xl font-bold text-slate-900 mb-8 leading-tight">
                                {selectedCar.name}
                            </h1>
                            <p className="text-slate-500 leading-relaxed text-base lg:text-lg">
                                {selectedCar.description || "Experience the future of driving with our premium electric vehicles. Unmatched performance, style, and sustainability."}
                            </p>
                        </div>

                        {/* Price Block */}
                        <div className="flex flex-col gap-2">
                            <div className="flex items-center gap-4">
                                <span className="text-3xl font-bold text-slate-900">
                                    ${displayPrice.toLocaleString()}
                                </span>
                                {discount > 0 && (
                                    <span className="bg-indigo-100 text-indigo-600 font-bold px-2 py-1 rounded-md text-sm">
                                        {discount}%
                                    </span>
                                )}
                            </div>
                            {originalPrice !== displayPrice && (
                                <span className="text-slate-400 font-bold text-lg line-through">
                                    ${originalPrice.toLocaleString()}
                                </span>
                            )}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <PremiumButton
                                className="flex-1 py-4 shadow-xl shadow-indigo-200"
                                onClick={() => navigate('/customer-portal/schedule-visit', { state: { car: selectedCar } })}
                            >
                                <Calendar className="w-5 h-5 mr-3" />
                                Schedule Visit
                            </PremiumButton>
                            <PremiumButton
                                className="flex-1 py-4 bg-slate-900 text-white hover:bg-slate-800 border-transparent"
                                onClick={() => navigate(`/customer-portal/payment/${selectedCar.id}`, { state: { car: selectedCar } })}
                            >
                                Buy Now
                            </PremiumButton>
                        </div>

                        {/* Specs Summary (Mini) */}
                        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-100 mt-8">
                            <div className="text-center">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">0-60 mph</p>
                                <p className="font-bold text-slate-900">{selectedCar.acceleration || 'N/A'}</p>
                            </div>
                            <div className="text-center border-l border-slate-100">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Range</p>
                                <p className="font-bold text-slate-900">{selectedCar.range || 'N/A'}</p>
                            </div>
                            <div className="text-center border-l border-slate-100">
                                <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Speed</p>
                                <p className="font-bold text-slate-900">{selectedCar.topSpeed || 'N/A'}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expanded Product Details Section */}
                <div className="mt-24 grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Technical Specs Table */}
                    <div className="lg:col-span-2 space-y-12">
                        <div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                                Technical Specifications
                                <div className="h-px bg-slate-200 flex-grow ml-4"></div>
                            </h3>
                            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                                <table className="w-full text-sm text-left">
                                    <tbody className="divide-y divide-slate-100">
                                        <tr className="flex flex-col sm:table-row">
                                            <th className="py-4 px-6 font-medium text-slate-500 bg-slate-50 sm:w-1/3">Performance</th>
                                            <td className="py-4 px-6 text-slate-900">
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div>
                                                        <span className="block text-xs text-slate-400">0-60 mph</span>
                                                        <span className="font-semibold">{selectedCar.acceleration || 'N/A'}</span>
                                                    </div>
                                                    <div>
                                                        <span className="block text-xs text-slate-400">Top Speed</span>
                                                        <span className="font-semibold">{selectedCar.topSpeed || 'N/A'}</span>
                                                    </div>
                                                </div>
                                            </td>
                                        </tr>
                                        {selectedCar.motorType === 'Electric' && (
                                            <tr className="flex flex-col sm:table-row">
                                                <th className="py-4 px-6 font-medium text-slate-500 bg-slate-50">EV Architecture</th>
                                                <td className="py-4 px-6 text-slate-900">
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between">
                                                            <span>Range (EPA est.)</span>
                                                            <span className="font-semibold">{selectedCar.range || 'N/A'}</span>
                                                        </div>
                                                        {selectedCar.batteryCapacity && (
                                                            <div className="flex justify-between">
                                                                <span>Battery Capacity</span>
                                                                <span className="font-semibold">{selectedCar.batteryCapacity}</span>
                                                            </div>
                                                        )}
                                                        {selectedCar.chargingSpeed && (
                                                            <div className="flex justify-between">
                                                                <span>Charging Speed</span>
                                                                <span className="font-semibold">{selectedCar.chargingSpeed}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                        {selectedCar.drivetrain && (
                                            <tr className="flex flex-col sm:table-row">
                                                <th className="py-4 px-6 font-medium text-slate-500 bg-slate-50">Drivetrain</th>
                                                <td className="py-4 px-6 text-slate-900">{selectedCar.drivetrain}</td>
                                            </tr>
                                        )}
                                        {(selectedCar.basicWarranty || selectedCar.batteryWarranty) && (
                                            <tr className="flex flex-col sm:table-row">
                                                <th className="py-4 px-6 font-medium text-slate-500 bg-slate-50">Warranty</th>
                                                <td className="py-4 px-6 text-slate-900">
                                                    {selectedCar.basicWarranty && <div>Basic Vehicle: {selectedCar.basicWarranty}</div>}
                                                    {selectedCar.batteryWarranty && <div>Battery & Drive Unit: {selectedCar.batteryWarranty}</div>}
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Feature Highlights */}
                        {selectedCar.features && selectedCar.features.length > 0 && (
                            <div>
                                <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center">
                                    Key Features
                                    <div className="h-px bg-slate-200 flex-grow ml-4"></div>
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {selectedCar.features.map((feature, i) => (
                                        <div key={i} className="flex gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                                            <div className="w-2 h-full bg-indigo-500 rounded-full flex-shrink-0"></div>
                                            <div>
                                                <h4 className="font-bold text-slate-900">{feature.name}</h4>
                                                <p className="text-sm text-slate-500 mt-1">{feature.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar: Reviews */}
                    <div className="space-y-12">
                        {selectedCar.averageRating && (
                            <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100">
                                <h3 className="font-bold text-lg text-slate-900 mb-4">Customer Reviews</h3>
                                <div className="flex items-end gap-2 mb-4">
                                    <span className="text-5xl font-black text-slate-900">{selectedCar.averageRating}</span>
                                    <div className="mb-2">
                                        <div className="flex text-amber-400 text-sm">★★★★★</div>
                                        <span className="text-xs text-slate-500">Based on {selectedCar.totalReviews || 0} ratings</span>
                                    </div>
                                </div>
                                {selectedCar.reviewDistribution && (
                                    <div className="space-y-3">
                                        {[
                                            { star: '5', percent: Math.round((selectedCar.reviewDistribution.fiveStar || 0) / (selectedCar.totalReviews || 1) * 100) },
                                            { star: '4', percent: Math.round((selectedCar.reviewDistribution.fourStar || 0) / (selectedCar.totalReviews || 1) * 100) },
                                            { star: '3', percent: Math.round((selectedCar.reviewDistribution.threeStar || 0) / (selectedCar.totalReviews || 1) * 100) },
                                            { star: '2', percent: Math.round((selectedCar.reviewDistribution.twoStar || 0) / (selectedCar.totalReviews || 1) * 100) },
                                            { star: '1', percent: Math.round((selectedCar.reviewDistribution.oneStar || 0) / (selectedCar.totalReviews || 1) * 100) }
                                        ].map(({ star, percent }) => (
                                            <div key={star} className="flex items-center gap-2 text-xs">
                                                <span className="w-3 text-slate-500">{star}★</span>
                                                <div className="flex-grow h-2 bg-slate-200 rounded-full overflow-hidden">
                                                    <div className="h-full bg-amber-400" style={{ width: `${percent}%` }}></div>
                                                </div>
                                                <span className="w-8 text-right text-slate-400">{percent}%</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                                {selectedCar.topReviews && selectedCar.topReviews[0] && (
                                    <div className="mt-6 pt-6 border-t border-slate-200">
                                        <h4 className="font-bold text-sm text-slate-900 mb-2">Top Review</h4>
                                        <p className="text-xs text-slate-500 italic">"{selectedCar.topReviews[0].reviewText}"</p>
                                        <p className="text-xs text-slate-400 mt-2">
                                            — {selectedCar.topReviews[0].reviewerName}
                                            {selectedCar.topReviews[0].verified && ', Verified Purchase'}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Lightbox Modal */}
                {isLightboxOpen && (
                    <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4">
                        <button
                            className="absolute top-6 right-6 text-white hover:text-indigo-400 transition-colors"
                            onClick={() => setIsLightboxOpen(false)}
                        >
                            <X className="w-8 h-8" />
                        </button>
                        <div className="max-w-4xl w-full">
                            <img
                                src={images[currentImageIndex] || selectedCar.primaryImageUrl}
                                alt="Full screen view"
                                className="w-full h-auto rounded-lg"
                            />
                            {images.length > 1 && (
                                <div className="flex justify-center gap-4 mt-6">
                                    {images.map((img, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => setCurrentImageIndex(idx)}
                                            className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${idx === currentImageIndex ? 'border-indigo-500 opacity-100' : 'border-transparent opacity-50 hover:opacity-100'
                                                }`}
                                        >
                                            <img src={img} className="w-full h-full object-cover" alt="thumbnail" />
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Related Cars Section */}
                {relatedCars.length > 0 && (
                    <div className="mt-24 border-t border-slate-100 pt-16">
                        <h3 className="text-2xl font-bold text-slate-900 mb-8">You Might Also Like</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            {relatedCars.map((car) => (
                                <div key={car.id} className="h-[450px]">
                                    <AutomotiveCard
                                        car={{
                                            id: car.id,
                                            name: car.name,
                                            price: typeof car.price === 'number' ? `$${car.price.toLocaleString()}` : String(car.price),
                                            image: car.primaryImageUrl,
                                            rating: car.averageRating || 5,
                                            onClick: () => {
                                                navigate(`/customer-portal/vehicle/${car.id}`);
                                                window.scrollTo(0, 0);
                                            }
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CarDetailsPage;
