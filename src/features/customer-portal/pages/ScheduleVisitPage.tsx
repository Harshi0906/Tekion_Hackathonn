import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import Cal, { getCalApi } from "@calcom/embed-react";
import { DealerSelector, Dealer } from '../components/DealerSelector';
import { appointmentApi } from '../services/appointmentApi';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../../../store';
import { addBooking } from '../../bookings/bookingsSlice';
import { motion, AnimatePresence } from 'framer-motion';

const ScheduleVisitPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { state } = useLocation();
    const car = state?.car;
    const [selectedDealer, setSelectedDealer] = useState<Dealer | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const { user } = useSelector((state: RootState) => state.auth);

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        let isMounted = true;
        (async function () {
            const cal = await getCalApi({});
            if (!isMounted) return;

            cal("ui", { "styles": { "branding": { "brandColor": "#4F46E5" } }, "hideEventTypeDetails": false, "layout": "month_view" });

            cal("on", {
                action: "dateSelected" as any,
                callback: (e: any) => {
                    // Scroll to time slots when a date is picked
                    setTimeout(() => {
                        if (containerRef.current) {
                            containerRef.current.scrollTo({ top: 260, behavior: 'smooth' });
                        }
                    }, 600);
                }
            });

            cal("on", {
                action: "bookingSuccessful" as any,
                callback: async (e: any) => {
                    // Cal.com booking completed - now create our backend appointment
                    if (!selectedDealer || !user) return;

                    const bookingData = e.detail?.data || e.detail;
                    const date = bookingData?.date || new Date().toISOString();
                    const customerPhone = bookingData?.responses?.phone || user.phoneNumber || '';

                    try {
                        // Create appointment in our backend
                        await appointmentApi.createAppointment({
                            userId: user.id || user.username,
                            dealershipId: selectedDealer.id,
                            salesPersonId: undefined,
                            date: date.split('T')[0],
                            time: date.split('T')[1]?.substring(0, 5) || '10:00',
                            status: 'SCHEDULED',
                            type: 'TEST_DRIVE',
                            notes: car ? `Test drive for ${car.year} ${car.make} ${car.model}` : 'General Visit',
                            customerPhone: customerPhone
                        });

                        // Add to local state
                        const newBooking = {
                            id: Math.random().toString(36).substr(2, 9),
                            dealerName: selectedDealer?.name || 'Authorized Dealer',
                            date: date,
                            carName: car?.name || 'Test Drive',
                            status: 'Scheduled' as const
                        };
                        dispatch(addBooking(newBooking));
                        setIsSuccess(true);

                        // Auto-dismiss success message after 5 seconds
                        setTimeout(() => setIsSuccess(false), 15000);
                    } catch (error) {
                        console.error("Error creating appointment:", error);
                        alert("Booking confirmed in calendar, but failed to notify sales team. Please contact us.");
                    }
                }
            });
        })();
        return () => { isMounted = false; };
    }, [selectedDealer, user, car, dispatch]);

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-3">
                <AnimatePresence>
                    {isSuccess && (
                        <motion.div
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            className="bg-white border border-emerald-200 rounded-xl shadow-lg overflow-hidden mb-4"
                        >
                            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-3">
                                <div className="flex items-center text-white">
                                    <Check className="w-6 h-6 mr-2" />
                                    <span className="font-bold text-lg">Appointment Confirmed!</span>
                                </div>
                            </div>
                            <div className="p-4 space-y-3">
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center mt-0.5">
                                        <Check className="w-3 h-3 text-emerald-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">Schedule Success</p>
                                        <p className="text-sm text-slate-600">Your test drive has been booked with {selectedDealer?.name}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="flex-shrink-0 w-5 h-5 bg-indigo-100 rounded-full flex items-center justify-center mt-0.5">
                                        <Check className="w-3 h-3 text-indigo-600" />
                                    </div>
                                    <div>
                                        <p className="font-semibold text-slate-900">Notification Sent</p>
                                        <p className="text-sm text-slate-600">Sales team has been notified and will contact you shortly</p>
                                    </div>
                                </div>
                                <div className="flex gap-2 pt-2">
                                    <button
                                        onClick={() => navigate('/customer-portal/my-vehicles')}
                                        className="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition-colors"
                                    >
                                        View My Bookings
                                    </button>
                                    <button
                                        onClick={() => setIsSuccess(false)}
                                        className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium transition-colors"
                                    >
                                        Dismiss
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Header */}
                <div className="flex items-center justify-between">
                    <button
                        onClick={() => navigate(-1)}
                        className="flex items-center text-slate-500 hover:text-indigo-600 transition-colors font-medium text-xs"
                    >
                        <ChevronLeft className="w-4 h-4 mr-1" />
                        Back to Vehicle
                    </button>
                    {car && (
                        <div className="text-right hidden sm:block">
                            <h2 className="text-sm font-bold text-slate-800">{car.name}</h2>
                            <p className="text-[10px] text-slate-500">Scheduling Test Drive</p>
                        </div>
                    )}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-[480px]">
                    {/* Left Section: Cal.com */}
                    <div className="bg-white rounded-xl border border-slate-200 shadow-lg overflow-hidden flex flex-col h-full">
                        <div className="px-2 py-1 border-b border-slate-100 bg-white">
                            <h1 className="text-lg font-bold text-slate-900">Select Date & Time</h1>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {selectedDealer
                                    ? `Scheduling with ${selectedDealer.name}`
                                    : 'Please select a preferred dealer.'}
                            </p>
                        </div>
                        <div ref={containerRef} className="flex-1 w-full bg-white relative overflow-y-auto">
                            {!selectedDealer && (
                                <div className="absolute inset-x-0 top-0 bg-indigo-50 border-b border-indigo-100 p-1.5 text-center text-[10px] text-indigo-700 z-10 flex items-center justify-center">
                                    <span className="inline-block w-1.5 h-1.5 rounded-full bg-indigo-600 mr-1.5 animate-pulse"></span>
                                    Select dealer for availability
                                </div>
                            )}
                            <Cal
                                calLink="rick/get-rick-rolled"
                                style={{ width: "100%", height: "100%", overflow: "scroll" }}
                                config={{ layout: 'month_view' }}
                            />
                        </div>
                    </div>

                    {/* Right Section: Dealers */}
                    <div className="h-full">
                        <DealerSelector
                            onSelect={setSelectedDealer}
                            selectedDealerId={selectedDealer?.id}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ScheduleVisitPage;
