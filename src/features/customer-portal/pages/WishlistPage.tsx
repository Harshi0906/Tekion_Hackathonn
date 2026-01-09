import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Trash2 } from 'lucide-react';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { RootState, AppDispatch } from '../../../store';
import { toggleWishlist, clearWishlist, fetchWishlist } from '../../wishlist/wishlistSlice';

const WishlistPage = () => {
    const dispatch = useDispatch<AppDispatch>();
    const wishlistItems = useSelector((state: RootState) => state.wishlist.items);

    useEffect(() => {
        dispatch(fetchWishlist());
    }, [dispatch]);

    return (
        <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                    <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
                    Your Wishlist
                </h2>
                {wishlistItems.length > 0 && (
                    <PremiumButton variant="outline" className="text-sm border-slate-200" onClick={() => dispatch(clearWishlist())}>
                        Clear All
                    </PremiumButton>
                )}
            </div>

            <AnimatePresence mode='popLayout'>
                {wishlistItems.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center py-32 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800"
                    >
                        <Heart className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                        <p className="text-xl text-slate-500 mb-6">Your wishlist is empty.</p>
                        <Link to="/customer-portal">
                            <PremiumButton>
                                Browse Cars
                            </PremiumButton>
                        </Link>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {wishlistItems.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                            >
                                <PremiumCard className="overflow-hidden p-0 h-full flex flex-col group relative">
                                    <button
                                        onClick={() => dispatch(toggleWishlist(item))}
                                        className="absolute top-3 right-3 z-10 p-2 bg-white/90 backdrop-blur-md rounded-full shadow-lg hover:bg-white transition-colors group/btn"
                                    >
                                        <Trash2 className="w-4 h-4 text-slate-400 group-hover/btn:text-rose-500 transition-colors" />
                                    </button>

                                    <div className="relative h-48 overflow-hidden">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    </div>

                                    <div className="p-6 flex flex-col flex-grow">
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{item.name}</h3>
                                        <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">{item.price}</p>

                                        <div className="mt-auto grid grid-cols-2 gap-3">
                                            <PremiumButton onClick={() => alert("Booking functionality coming soon!")} className="col-span-2">
                                                Book Test Drive
                                            </PremiumButton>
                                        </div>
                                    </div>
                                </PremiumCard>
                            </motion.div>
                        ))}
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default WishlistPage;
