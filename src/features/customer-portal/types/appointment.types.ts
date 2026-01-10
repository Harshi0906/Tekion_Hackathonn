export interface AppointmentRequest {
    userId?: string;
    dealershipId: string;
    salesPersonId?: string;
    date: string;
    time: string;
    status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
    type: 'TEST_DRIVE' | 'SERVICE' | 'CONSULTATION';
    notes?: string;
    customerPhone?: string;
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
    customerPhone?: string;
    createdAt: string;
    updatedAt: string;
}
