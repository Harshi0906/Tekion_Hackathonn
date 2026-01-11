import React from 'react';
import { MoreVertical, Clock, Car } from 'lucide-react';

interface Appointment {
    id: string;
    customerName: string;
    type: 'Test Drive' | 'Follow-up' | 'Delivery';
    time: string;
    vehicle: string;
    color: string;
}

const appointments: Appointment[] = [
    {
        id: '1',
        customerName: 'John Smith',
        type: 'Test Drive',
        time: 'Today, 2:00 PM',
        vehicle: '2024 Toyota Camry',
        color: 'bg-blue-100 text-blue-700'
    },
    {
        id: '2',
        customerName: 'Sarah Johnson',
        type: 'Delivery',
        time: 'Today, 4:30 PM',
        vehicle: '2024 Honda CR-V',
        color: 'bg-green-100 text-green-700'
    },
    {
        id: '3',
        customerName: 'Mike Davis',
        type: 'Follow-up',
        time: 'Tomorrow, 10:00 AM',
        vehicle: '2024 Ford F-150',
        color: 'bg-amber-100 text-amber-700'
    },
    {
        id: '4',
        customerName: 'Emily Wilson',
        type: 'Test Drive',
        time: 'Tomorrow, 3:00 PM',
        vehicle: '2024 Tesla Model 3',
        color: 'bg-blue-100 text-blue-700'
    },
];

const UpcomingSchedule: React.FC = () => {
    return (
        <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-slate-900">Upcoming Schedule</h3>
                <button className="text-slate-400 hover:text-slate-600">
                    <MoreVertical className="w-5 h-5" />
                </button>
            </div>

            <div className="space-y-4">
                {appointments.map((appointment) => (
                    <div
                        key={appointment.id}
                        className="flex items-start gap-3 p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 transition-colors"
                    >
                        <div className="flex-shrink-0 mt-1">
                            <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                                <Car className="w-5 h-5 text-indigo-600" />
                            </div>
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                                <h4 className="text-sm font-semibold text-slate-900">{appointment.customerName}</h4>
                                <span className={`text-xs font-medium px-2 py-1 rounded ${appointment.color}`}>
                                    {appointment.type}
                                </span>
                            </div>
                            <p className="text-sm text-slate-600 mb-1">{appointment.vehicle}</p>
                            <div className="flex items-center gap-3 text-xs text-slate-500">
                                <span className="flex items-center gap-1">
                                    <Clock className="w-3 h-3" />
                                    {appointment.time}
                                </span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default UpcomingSchedule;
