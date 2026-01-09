import api from '../../../lib/api';
import { Appointment, AppointmentRequest } from '../types/appointment.types';

export const appointmentApi = {
    /**
     * Create a new appointment
     */
    createAppointment: async (appointment: AppointmentRequest): Promise<Appointment> => {
        const response = await api.post<Appointment>('/api/appointments', appointment);
        return response.data;
    },

    /**
     * Get user appointments
     */
    getUserAppointments: async (userId: string): Promise<Appointment[]> => {
        const response = await api.get<Appointment[]>(`/api/appointments/user/${userId}`);
        return response.data;
    },
};
