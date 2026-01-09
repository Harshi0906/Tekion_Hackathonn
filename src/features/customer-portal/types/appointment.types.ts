export interface AppointmentRequest {
    userId?: string;
    dealershipId: string;
    salesPersonId?: string;
    date: string;
    time: string;
    status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
    type: 'TEST_DRIVE' | 'SERVICE' | 'CONSULTATION';
    notes?: string;
}

export interface Appointment {
    id: string;
    userId: string;
    dealershipId: string;
    salesPersonId?: string;
    date: string;
    time: string;
    status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
    type: 'TEST_DRIVE' | 'SERVICE' | 'CONSULTATION';
    notes?: string;
    createdAt: string;
    updatedAt: string;
}
