import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, CreditCard, ShieldCheck, Check, Loader2, AlertCircle } from 'lucide-react';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { PremiumCard } from '../../../components/ui/PremiumCard';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import api from '../../../lib/api';
import { StripeCheckoutForm } from '../components/StripeCheckoutForm';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';

const PaymentPage = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const user = useSelector((state: RootState) => state.auth.user);
    const [clientSecret, setClientSecret] = useState<string | null>(null);
    const [stripePublishableKey, setStripePublishableKey] = useState<string | null>(null);
    const [paymentStatus, setPaymentStatus] = useState<'initial' | 'processing' | 'succeeded' | 'failed' | 'requires_payment_method'>('initial');
    const [isLoadingSecret, setIsLoadingSecret] = useState(true);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);
    const hasPersistedRef = useRef(false);

    // 1. Resolve Car Data (Check state, then sessionStorage, then fallback)
    const getInitialCar = () => {
        if (state?.car) {
            // Store it for refresh/redirect
            sessionStorage.setItem('current_purchase_car', JSON.stringify(state.car));
            return state.car;
        }
        const stored = sessionStorage.getItem('current_purchase_car');
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error("Failed to parse stored car data", e);
            }
        }
        return {
            name: 'Tesla Model S Plaid',
            price: '$89,990',
            images: ['https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800'],
            numericPrice: 89990,
            specs: { range: '396 mi', acceleration: '1.99s', topSpeed: '200 mph' }
        };
    };

    const [car] = useState(getInitialCar);

    const persistPurchase = async () => {
        // Protection against double addition
        if (hasPersistedRef.current || !user?.id) return;
        hasPersistedRef.current = true;

        try {
            const vehicleData = {
                vin: `TEKO-${Math.random().toString(36).substring(2, 10).toUpperCase()}`,
                make: car.name.split(' ')[0],
                model: car.name.split(' ').slice(1).join(' '),
                year: 2024,
                color: 'Midnight Silver',
                customerId: user.id,
                purchaseDate: new Date().toISOString(),
                status: 'Active',
                mileage: '0 mi',
                warrantyStatus: '4 Year / 50,000 mi Basic',
                imageUrl: car.images?.[0] || car.baseImage || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
                range: car.specs?.range || '396 mi',
                topSpeed: car.specs?.topSpeed || '200 mph',
                acceleration: car.specs?.acceleration || '1.99s',
                drivetrain: 'Dual Motor AWD',
                nextService: new Date(new Date().setFullYear(new Date().getFullYear() + 1)).toISOString()
            };

            await api.post('/vehicles', vehicleData);
            console.log('Vehicle successfully added to user garage (idempotent)');
            // Clear sessionStorage after successful persistence
            sessionStorage.removeItem('current_purchase_car');
        } catch (error) {
            console.error('Failed to persist vehicle purchase', error);
            hasPersistedRef.current = false; // Allow retry if it failed
        }
    };

    // Check for redirect status on mount
    useEffect(() => {
        const query = new URLSearchParams(window.location.search);
        const secret = query.get('payment_intent_client_secret');
        const status = query.get('redirect_status');

        if (secret) {
            setClientSecret(secret);
            if (status === 'succeeded') {
                setPaymentStatus('succeeded');
                setIsLoadingSecret(false);
                persistPurchase();
            } else if (status === 'failed') {
                setPaymentStatus('failed');
                setErrorMessage('Your payment was not successful, please try again.');
                setIsLoadingSecret(false);
            }
        }
    }, [user?.id]); // user.id is needed for persistPurchase

    useEffect(() => {
        // Only create a new intent if we're not already handling a redirect
        if (paymentStatus !== 'initial') return;

        const createIntent = async () => {
            try {
                const priceValue = typeof car.price === 'string' ? car.price : car.price.toString();
                const priceMatch = priceValue.match(/\d+/g);
                const rawAmount = priceMatch ? parseInt(priceMatch.join('')) : 89990;
                const amountInCents = rawAmount * 100;

                const response = await api.post('/payments/create-intent', {
                    amount: amountInCents,
                    currency: 'usd'
                });
                setClientSecret(response.data.clientSecret);
                setStripePublishableKey(response.data.publishableKey);
            } catch (error) {
                console.error('Failed to create payment intent', error);
                setErrorMessage('Could not initialize payment system. Please try again.');
            } finally {
                setIsLoadingSecret(false);
            }
        };

        createIntent();
    }, [car.price, paymentStatus]);

    const handleSuccess = () => {
        setPaymentStatus('succeeded');
        persistPurchase();
    };

    if (paymentStatus === 'succeeded') {
        const displayPrice = typeof car.price === 'number' ? `$${car.price.toLocaleString()}` : car.price;
        const mainImage = car.images?.[0] || car.baseImage || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800';

        return (
            <div className="max-w-4xl mx-auto py-12 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
                >
                    <div className="bg-indigo-600 p-12 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -ml-32 -mt-32 blur-3xl" />
                            <div className="absolute bottom-0 right-0 w-64 h-64 bg-white rounded-full -mr-32 -mb-32 blur-3xl" />
                        </div>

                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: 'spring', damping: 12, stiffness: 200, delay: 0.2 }}
                            className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl"
                        >
                            <Check className="w-12 h-12 text-indigo-600 stroke-[3]" />
                        </motion.div>

                        <h2 className="text-4xl font-black text-white mb-2 tracking-tight">Purchase Confirmed!</h2>
                        <p className="text-indigo-100 text-lg font-medium">Your {car.name} is ready for delivery.</p>
                    </div>

                    <div className="p-10">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                            <div>
                                <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">Order Summary</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-md">
                                            <img src={mainImage} alt={car.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-slate-900 dark:text-white">{car.name}</p>
                                            <p className="text-sm text-slate-500">2024 Model • Luxury</p>
                                        </div>
                                    </div>
                                    <div className="pt-4 border-t border-dashed border-slate-200 dark:border-slate-700">
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-500">Subtotal</span>
                                            <span className="font-semibold text-slate-900 dark:text-white">{displayPrice}</span>
                                        </div>
                                        <div className="flex justify-between text-sm mb-2">
                                            <span className="text-slate-500">Delivery & Fees</span>
                                            <span className="font-semibold text-slate-900 dark:text-white">$1,845</span>
                                        </div>
                                        <div className="flex justify-between text-xl font-black text-indigo-600 dark:text-indigo-400 mt-4">
                                            <span>Total Paid</span>
                                            <span>{displayPrice}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-4">What's Next?</h3>
                                    <div className="space-y-4">
                                        <div className="flex gap-4">
                                            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                                                <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs">01</span>
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Our sales concierge will reach out within 2 hours to confirm delivery.</p>
                                        </div>
                                        <div className="flex gap-4">
                                            <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-900/30 flex items-center justify-center flex-shrink-0">
                                                <span className="text-indigo-600 dark:text-indigo-400 font-bold text-xs">02</span>
                                            </div>
                                            <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">Track your vehicle progress in the "My Garage" section.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="mt-12 flex flex-col sm:flex-row gap-4">
                            <PremiumButton
                                className="flex-1 py-4 text-base shadow-xl shadow-indigo-500/20"
                                onClick={() => navigate('/customer-portal')}
                            >
                                Back to Browsing
                            </PremiumButton>
                            <PremiumButton
                                variant="outline"
                                className="flex-1 py-4 text-base border-slate-200 dark:border-slate-800"
                                onClick={() => navigate('/customer-portal/my-vehicles')}
                            >
                                Go to My Garage
                            </PremiumButton>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    if (paymentStatus === 'failed') {
        return (
            <div className="max-w-2xl mx-auto py-24 px-4 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="bg-white dark:bg-slate-900 p-12 rounded-[2.5rem] border border-rose-100 dark:border-rose-900/30 shadow-2xl shadow-rose-500/5"
                >
                    <div className="w-24 h-24 bg-rose-50 dark:bg-rose-900/20 rounded-full flex items-center justify-center mx-auto mb-8">
                        <AlertCircle className="w-12 h-12 text-rose-500" />
                    </div>
                    <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Payment Failed</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-10 text-lg leading-relaxed">{errorMessage}</p>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <PremiumButton
                            className="flex-1 py-4 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-100"
                            onClick={() => {
                                const url = new URL(window.location.href);
                                url.search = '';
                                window.history.replaceState({}, '', url.toString());
                                setPaymentStatus('initial');
                                setErrorMessage(null);
                                hasPersistedRef.current = false;
                            }}
                        >
                            Try Again
                        </PremiumButton>
                        <PremiumButton
                            variant="outline"
                            className="flex-1 py-4"
                            onClick={() => navigate('/customer-portal')}
                        >
                            Back to Inventory
                        </PremiumButton>
                    </div>
                </motion.div>
            </div>
        );
    }

    const displayPrice = typeof car.price === 'number' ? `$${car.price.toLocaleString()}` : car.price;
    const mainImage = car.images?.[0] || car.baseImage || 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800';

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
                onClick={() => navigate('/customer-portal')}
                className="flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-8 transition-colors group"
            >
                <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center mr-3 group-hover:bg-slate-200 dark:group-hover:bg-slate-700 transition-colors">
                    <ChevronLeft className="w-4 h-4" />
                </div>
                <span className="font-medium">Back</span>
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                <div className="lg:col-span-5 space-y-6">
                    <h1 className="text-4xl font-bold text-slate-900 dark:text-white tracking-tight">Checkout</h1>
                    <p className="text-slate-500 dark:text-slate-400">Review your order details and complete your purchase securely.</p>

                    <PremiumCard className="overflow-hidden border-none shadow-2xl">
                        <div className="aspect-[16/10] relative">
                            <img src={mainImage} alt={car.name} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-6 left-6 text-white">
                                <h3 className="text-2xl font-bold">{car.name}</h3>
                                <p className="opacity-90">Model Year 2024</p>
                            </div>
                        </div>
                        <div className="p-8">
                            <div className="space-y-4">
                                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-slate-500 font-medium">Retail Price</span>
                                    <span className="text-slate-900 dark:text-white font-bold">{displayPrice}</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                                    <div className="flex flex-col">
                                        <span className="text-slate-500 font-medium">Destination & Prep</span>
                                        <span className="text-[10px] text-slate-400 uppercase tracking-wider">Fixed fee</span>
                                    </div>
                                    <span className="text-slate-900 dark:text-white font-bold">$1,395</span>
                                </div>
                                <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-800">
                                    <span className="text-slate-500 font-medium">Documentation Fee</span>
                                    <span className="text-slate-900 dark:text-white font-bold">$450</span>
                                </div>
                                <div className="flex justify-between items-center pt-2">
                                    <span className="text-slate-900 dark:text-white text-xl font-bold">Total Amount</span>
                                    <span className="text-indigo-600 dark:text-indigo-400 text-3xl font-black">{displayPrice}</span>
                                </div>
                            </div>
                        </div>
                    </PremiumCard>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-green-50 dark:bg-green-900/20 flex items-center justify-center">
                                <ShieldCheck className="w-5 h-5 text-green-500" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Security</p>
                                <p className="text-xs font-semibold text-slate-900 dark:text-white">SSL Encrypted</p>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-orange-50 dark:bg-orange-900/20 flex items-center justify-center">
                                <CreditCard className="w-5 h-5 text-orange-500" />
                            </div>
                            <div>
                                <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Compliance</p>
                                <p className="text-xs font-semibold text-slate-900 dark:text-white">PCI DSS Level 1</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-7">
                    <AnimatePresence mode="wait">
                        {isLoadingSecret ? (
                            <motion.div
                                key="loading"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="bg-white dark:bg-slate-900 p-12 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col items-center justify-center min-h-[400px]"
                            >
                                <div className="space-y-6 text-center">
                                    <div className="relative">
                                        <Loader2 className="w-12 h-12 text-indigo-500 animate-spin mx-auto" />
                                        <div className="absolute inset-0 blur-xl bg-indigo-500/20 rounded-full" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Preparing secure checkout</h3>
                                        <p className="text-slate-500">Establishing encrypted connection with Stripe...</p>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (clientSecret && stripePublishableKey) ? (
                            <motion.div
                                key="form"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="bg-white dark:bg-slate-900 p-10 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full -mr-16 -mt-16 blur-3xl pointer-events-none" />

                                <div className="relative z-10">
                                    <div className="flex items-center justify-between mb-8">
                                        <div>
                                            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-3">
                                                Credit or Debit Card
                                            </h2>
                                            <p className="text-slate-500 text-sm mt-1">Payments are processed by Stripe</p>
                                        </div>
                                        <div className="flex gap-2">
                                            <div className="h-8 w-12 bg-slate-50 dark:bg-slate-800 rounded flex items-center justify-center border border-slate-100 dark:border-slate-700">
                                                <div className="w-6 h-4 bg-slate-300 dark:bg-slate-600 rounded-sm" />
                                            </div>
                                            <div className="h-8 w-12 bg-slate-50 dark:bg-slate-800 rounded flex items-center justify-center border border-slate-100 dark:border-slate-700">
                                                <div className="w-6 h-4 bg-slate-300 dark:bg-slate-600 rounded-sm" />
                                            </div>
                                        </div>
                                    </div>

                                    <Elements
                                        stripe={loadStripe(stripePublishableKey)}
                                        options={{ clientSecret, appearance: { theme: 'stripe' } }}
                                    >
                                        <StripeCheckoutForm clientSecret={clientSecret} amount={displayPrice} onSuccess={handleSuccess} />
                                    </Elements>

                                    <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800">
                                        <p className="text-center text-[11px] text-slate-400 leading-relaxed uppercase tracking-widest font-bold">
                                            By clicking pay, you agree to Teko Auto's <span className="text-slate-600 dark:text-slate-200 cursor-pointer">Terms of Service</span> and <span className="text-slate-600 dark:text-slate-200 cursor-pointer">Purchase Policy</span>.
                                        </p>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="error"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="bg-rose-50 dark:bg-rose-900/10 p-12 rounded-3xl border border-rose-100 dark:border-rose-900/30 text-center"
                            >
                                <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                                <h3 className="text-xl font-bold text-rose-900 dark:text-rose-100 mb-2">Checkout Error</h3>
                                <p className="text-rose-700 dark:text-rose-300 mb-6">{errorMessage || "We couldn't initialize the payment system. Please refresh the page or contact support."}</p>
                                <PremiumButton variant="outline" onClick={() => window.location.reload()}>
                                    Try Again
                                </PremiumButton>
                            </motion.div>
                        )
                        }
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
