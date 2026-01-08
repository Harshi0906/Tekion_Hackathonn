import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, CreditCard, ShieldCheck, Check } from 'lucide-react';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { PremiumCard } from '../../../components/ui/PremiumCard';

const PaymentPage = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    // Mock car data fallback if state is missing
    const car = state?.car || {
        name: 'Tesla Model S Plaid',
        price: '$89,990',
        images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800']
    };

    const handlePayment = (e: React.FormEvent) => {
        e.preventDefault();
        setIsProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);

            // Redirect after success
            setTimeout(() => {
                navigate('/customer-portal/my-vehicles');
            }, 2000);
        }, 1500);
    };

    if (isSuccess) {
        return (
            <div className="min-h-[80vh] flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/30">
                        <Check className="w-12 h-12 text-white" />
                    </div>
                    <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Payment Successful!</h2>
                    <p className="text-slate-500 dark:text-slate-400">Congratulations on your new {car.name}</p>
                    <p className="text-sm text-slate-400 mt-4">Redirecting to your garage...</p>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto">
            <button
                onClick={() => navigate(-1)}
                className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-6 transition-colors"
            >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Back to Inventory
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="space-y-6">
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Checkout</h1>

                    <PremiumCard className="overflow-hidden">
                        <div className="aspect-video relative">
                            <img src={car.images[0]} alt={car.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="p-6">
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{car.name}</h3>
                            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">{car.price}</p>

                            <div className="space-y-3 pt-6 border-t border-slate-100 dark:border-slate-800">
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Vehicle Price</span>
                                    <span className="text-slate-900 dark:text-white font-medium">{car.price}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Processing Fee</span>
                                    <span className="text-slate-900 dark:text-white font-medium">$299</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-slate-500">Registration</span>
                                    <span className="text-slate-900 dark:text-white font-medium">$450</span>
                                </div>
                                <div className="flex justify-between text-lg font-bold pt-4 border-t border-slate-100 dark:border-slate-800">
                                    <span className="text-slate-900 dark:text-white">Total</span>
                                    <span className="text-indigo-600 dark:text-indigo-400">{car.price}</span>
                                </div>
                            </div>
                        </div>
                    </PremiumCard>

                    <div className="flex items-center gap-2 text-sm text-slate-500 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-lg">
                        <ShieldCheck className="w-5 h-5 text-green-500" />
                        <span>Secure SSL Encryption. Your data is protected.</span>
                    </div>
                </div>

                {/* Payment Form */}
                <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                        <CreditCard className="w-5 h-5 text-indigo-500" />
                        Payment Details
                    </h2>

                    <form onSubmit={handlePayment} className="space-y-6">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Cardholder Name</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="John Doe"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Card Number</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                                    placeholder="0000 0000 0000 0000"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Expiry Date</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                                        placeholder="MM/YY"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">CVC</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:ring-2 focus:ring-indigo-500 outline-none"
                                        placeholder="123"
                                    />
                                </div>
                            </div>
                        </div>

                        <PremiumButton
                            type="submit"
                            className="w-full py-3 text-base flex items-center justify-center gap-2"
                            disabled={isProcessing}
                        >
                            {isProcessing ? (
                                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <>
                                    Confirm Payment
                                </>
                            )}
                        </PremiumButton>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
