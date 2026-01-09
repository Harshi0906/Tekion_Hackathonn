import { motion } from 'framer-motion';
import { useSelector } from 'react-redux';
import { RootState } from '../../../store';
import { Calendar, Clock, MapPin } from 'lucide-react';

const MyVehiclesPage = () => {
    const bookings = useSelector((state: RootState) => state.bookings?.items || []);

    if (bookings.length === 0) {
        return (
            <div className="max-w-5xl mx-auto space-y-8">
                <div className="flex items-end justify-between border-b border-slate-200 pb-6">
                    <div>
                        <h1 className="text-3xl font-light text-slate-900">My Bookings</h1>
                        <p className="text-slate-500 mt-1">Scheduled Appointments & Test Drives</p>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center py-20 bg-white rounded-2xl border-2 border-dashed border-slate-200">
                    <Calendar className="w-16 h-16 text-slate-300 mb-4" />
                    <h2 className="text-xl font-semibold text-slate-900">No scheduled visits</h2>
                    <p className="text-slate-500 mt-2">You haven't booked any test drives or service visits yet.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-end justify-between border-b border-slate-200 pb-6">
                <div>
                    <h1 className="text-3xl font-light text-slate-900">
                        My Bookings
                    </h1>
                    <p className="text-slate-500 mt-1">
                        Scheduled Appointments & Test Drives
                    </p>
                </div>
            </div>

            <div className="grid gap-6">
                {bookings.map((booking, index) => (
                    <motion.div
                        key={booking.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow duration-300"
                    >
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`px-2.5 py-0.5 rounded text-xs font-medium uppercase tracking-wide border ${booking.status === 'Scheduled'
                                            ? 'border-indigo-200 bg-indigo-50 text-indigo-700'
                                            : 'border-slate-200 bg-slate-50 text-slate-700'
                                        }`}>
                                        {booking.status}
                                    </span>
                                    <span className="text-xs text-slate-400">ID: {booking.id}</span>
                                </div>
                                <h3 className="text-xl font-bold text-slate-900">{booking.carName || 'General Visit'}</h3>
                                <div className="flex items-center gap-2 text-slate-600 mt-1">
                                    <MapPin className="w-4 h-4" />
                                    <span>{booking.dealerName}</span>
                                </div>
                            </div>

                            <div className="flex flex-col md:items-end gap-1 min-w-[200px]">
                                <div className="flex items-center gap-2 text-slate-700">
                                    <Calendar className="w-4 h-4 text-slate-400" />
                                    <span className="font-medium">
                                        {new Date(booking.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2 text-slate-500 text-sm">
                                    <Clock className="w-4 h-4 text-slate-400" />
                                    <span>
                                        {new Date(booking.date).toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default MyVehiclesPage;
