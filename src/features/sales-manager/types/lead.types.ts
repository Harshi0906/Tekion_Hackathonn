export enum LeadStatus {
    NEW = 'NEW',
    CONTACTED = 'CONTACTED',
    TEST_DRIVE = 'TEST_DRIVE',
    NEGOTIATION = 'NEGOTIATION',
    COMPLETED = 'COMPLETED',
    LOST = 'LOST'
}

export interface Lead {
    id: string;
    name: string;
    phoneNumber: string;
    email: string;
    source?: string;
    status: LeadStatus | string;
    assignedAdvisorId?: string;
    customerId?: string;
    interestVehicleId?: string;
    interestVehicleName?: string;
    assignedSalesPersonId?: string;
    assignedSalesPersonName?: string;
    createdAt: string;
    updatedAt: string;
    notes?: string;
}

export interface LeadUpdateRequest {
    name?: string;
    phoneNumber?: string;
    email?: string;
    source?: string;
    status?: LeadStatus | string;
    assignedAdvisorId?: string;
    customerId?: string;
    interestVehicleId?: string;
    interestVehicleName?: string;
    assignedSalesPersonId?: string;
    assignedSalesPersonName?: string;
    notes?: string;
}

export interface CreateLeadFromCustomerRequest {
    customerId: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
}
