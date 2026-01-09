import { useState } from 'react';
import {
    PaymentElement,
    useStripe,
    useElements
} from '@stripe/react-stripe-js';
import { PremiumButton } from '../../../components/ui/PremiumButton';
import { AlertCircle } from 'lucide-react';

interface StripeCheckoutFormProps {
    clientSecret: string; // Kept in interface if needed by parent, though unused here
    amount: string;
    onSuccess: () => void;
}

export const StripeCheckoutForm = ({ amount, onSuccess }: StripeCheckoutFormProps) => {
    const stripe = useStripe();
    const elements = useElements();

    const [message, setMessage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        setIsLoading(true);

        const { error, paymentIntent } = await stripe.confirmPayment({
            elements,
            confirmParams: {
                // Return URL can be a success page, but here we handle it in-place
                return_url: window.location.href,
            },
            redirect: 'if_required',
        });

        if (error) {
            if (error.type === "card_error" || error.type === "validation_error") {
                setMessage(error.message || "An unexpected error occurred.");
            } else {
                setMessage("An unexpected error occurred.");
            }
        } else if (paymentIntent && paymentIntent.status === "succeeded") {
            onSuccess();
        }

        setIsLoading(false);
    };

    return (
        <form id="payment-form" onSubmit={handleSubmit} className="space-y-6">
            <PaymentElement id="payment-element" options={{ layout: 'tabs' }} />

            {message && (
                <div className="flex items-center gap-2 p-4 rounded-xl bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 text-sm border border-rose-100 dark:border-rose-800">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{message}</p>
                </div>
            )}

            <PremiumButton
                disabled={isLoading || !stripe || !elements}
                id="submit"
                className="w-full py-4 text-base font-bold flex items-center justify-center gap-2 shadow-xl shadow-indigo-500/20"
            >
                {isLoading ? (
                    <span className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                    <>
                        Pay {amount} Securely
                    </>
                )}
            </PremiumButton>
        </form>
    );
};
