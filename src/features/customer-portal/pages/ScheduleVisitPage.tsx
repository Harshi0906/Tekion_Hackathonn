import { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Check } from 'lucide-react';
import Cal, { getCalApi } from "@calcom/embed-react";
import { DealerSelector, Dealer } from '../components/DealerSelector';
import { appointmentApi } from '../services/appointmentApi';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';

import { useDispatch } from 'react-redux';
import { addBooking } from '../../bookings/bookingsSlice';


const ScheduleVisitPage = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { state } = useLocation();
    const car = state?.car;
    const [selectedDealer, setSelectedDealer] = useState<Dealer | null>(null);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { user } = useSelector((state: RootState) => state.auth);

    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        (async function () {
            const cal = await getCalApi({});
            cal("ui", { "styles": { "branding": { "brandColor": "#4F46E5" } }, "hideEventTypeDetails": false, "layout": "month_view" });

            cal("on", {
                action: "dateSelected" as any,
                callback: (e: any) => {
                    const date = e.detail?.date || new Date().toISOString();
                    setSelectedDate(date);
                callback: () => {
                    // e.detail.date is usually available in the event, but for now we simulate
                    setSelectedDate(new Date().toISOString());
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
                callback: (e: any) => {
                    const date = e.detail?.data?.date || e.detail?.date || new Date().toISOString();
                    const bookingId = e.detail?.data?.uid || Math.random().toString(36).substr(2, 9);

                    const newBooking = {
                        id: bookingId,
                        dealerName: selectedDealer?.name || 'Authorized Dealer',
                        date: date,
                        carName: car?.name || 'Test Drive',
                        status: 'Scheduled' as const
                    };

                    dispatch(addBooking(newBooking));
                    alert("Booking Confirmed via Cal.com!");
                    navigate('/customer-portal/my-vehicles');
                }
            });
        })();
    }, []);

    const handleConfirm = async () => {
        if (!selectedDealer || !selectedDate) return;

        if (!user) {
            // Store return url and redirect to login
            // For now just alert
            alert("Please log in to schedule a visit.");
            navigate('/login');
            return;
        }

        setIsSubmitting(true);
        try {
            await appointmentApi.createAppointment({
                userId: user.id || user.username, // Fallback if id missing
                dealershipId: selectedDealer.id,
                salesPersonId: undefined, // Assign automatically or later
                date: selectedDate.split('T')[0],
                time: selectedDate.split('T')[1]?.substring(0, 5) || '10:00', // Basic parsing
                status: 'SCHEDULED',
                type: 'TEST_DRIVE',
                notes: car ? `Test drive for ${car.year} ${car.make} ${car.model}` : 'General Visit'
            });

            alert("Your visit has been scheduled successfully!");
            navigate('/customer-portal');
        } catch (error) {
            console.error("Error scheduling visit:", error);
            alert("Failed to schedule visit. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
        console.log("Confirming appointment:", { dealer: selectedDealer, date: selectedDate });

        const newBooking = {
            id: Math.random().toString(36).substr(2, 9),
            dealerName: selectedDealer.name,
            date: selectedDate,
            carName: car?.name || 'Test Drive',
            status: 'Scheduled' as const
        };

        dispatch(addBooking(newBooking));
        alert("Your request has been sent to the dealership!");
        navigate('/customer-portal');
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 font-sans">
            <div className="max-w-4xl mx-auto space-y-3">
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

            {/* Confirm Floating Button */}
            <div className={`fixed bottom-8 right-8 z-50 transition-all duration-500 transform ${selectedDealer ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0 pointer-events-none'}`}>
                <button
                    onClick={handleConfirm}
                    disabled={!selectedDealer || isSubmitting}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-2xl ring-4 ring-white transition-all ${selectedDealer
                    disabled={!selectedDealer || !selectedDate}
                    className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold shadow-2xl ring-4 ring-white transition-all ${selectedDealer && selectedDate
                        ? 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105'
                        : 'bg-slate-300 text-slate-500 cursor-not-allowed'
                        }`}
                >
                    <span>{isSubmitting ? 'Scheduling...' : (selectedDealer ? 'Confirm Appointment' : 'Select a Dealer')}</span>
                    {selectedDealer && !isSubmitting && <Check className="w-5 h-5" />}
                    <span>
                        {!selectedDealer
                            ? 'Select a Dealer'
                            : !selectedDate
                                ? 'Select Date & Time'
                                : 'Confirm Appointment'}
                    </span>
                    {selectedDealer && selectedDate && <Check className="w-5 h-5" />}
                </button>
            </div>
        </div>
    );
};

export default ScheduleVisitPage;
