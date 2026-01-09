import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft } from 'lucide-react';
import Cal, { getCalApi } from "@calcom/embed-react";
import { DealerSelector, Dealer } from '../components/DealerSelector';

const ScheduleVisitPage = () => {
    const navigate = useNavigate();
    const { state } = useLocation();
    const car = state?.car;
    const [selectedDealer, setSelectedDealer] = useState<Dealer | null>(null);

    useEffect(() => {
        (async function () {
            const cal = await getCalApi({});
            cal("ui", { "styles": { "branding": { "brandColor": "#4F46E5" } }, "hideEventTypeDetails": false, "layout": "month_view" });
        })();
    }, []);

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
                        <div className="p-3 border-b border-slate-100 bg-white">
                            <h1 className="text-lg font-bold text-slate-900">Select Date & Time</h1>
                            <p className="text-xs text-slate-500 mt-0.5">
                                {selectedDealer
                                    ? `Scheduling with ${selectedDealer.name}`
                                    : 'Please select a preferred dealer.'}
                            </p>
                        </div>
                        <div className="flex-1 w-full bg-white relative overflow-y-auto">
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
