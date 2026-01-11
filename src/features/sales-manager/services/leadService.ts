import api from '../../../lib/api';
import { Lead, LeadUpdateRequest, CreateLeadFromCustomerRequest } from '../types/lead.types';

export const leadService = {
    /**
     * Get all leads, optionally filtered by status
     */
    getAllLeads: async (status?: string): Promise<Lead[]> => {
        const params = status ? { status } : {};
        const response = await api.get('/leads', { params });
        return response.data;
    },

    /**
     * Get a single lead by ID
     */
    getLeadById: async (id: string): Promise<Lead> => {
        const response = await api.get(`/leads/${id}`);
        return response.data;
    },

    /**
     * Create a new lead
     */
    createLead: async (lead: LeadUpdateRequest): Promise<Lead> => {
        const response = await api.post('/leads', lead);
        return response.data;
    },

    /**
     * Update an existing lead
     */
    updateLead: async (id: string, lead: LeadUpdateRequest): Promise<Lead> => {
        const response = await api.put(`/leads/${id}`, lead);
        return response.data;
    },

    /**
     * Update lead status only
     */
    updateLeadStatus: async (id: string, status: string): Promise<Lead> => {
        const response = await api.patch(`/leads/${id}/status`, null, {
            params: { status }
        });
        return response.data;
    },

    /**
     * Assign sales person to lead
     */
    assignSalesPerson: async (
        id: string,
        salesPersonId: string,
        salesPersonName: string
    ): Promise<Lead> => {
        const response = await api.patch(`/leads/${id}/assign`, null, {
            params: { salesPersonId, salesPersonName }
        });
        return response.data;
    },

    /**
     * Create lead from existing customer
     */
    createLeadFromCustomer: async (
        request: CreateLeadFromCustomerRequest
    ): Promise<Lead> => {
        const response = await api.post(
            `/leads/from-customer/${request.customerId}`,
            null,
            {
                params: {
                    customerName: request.customerName,
                    customerEmail: request.customerEmail,
                    customerPhone: request.customerPhone
                }
            }
        );
        return response.data;
    },

    /**
     * Delete a lead
     */
    deleteLead: async (id: string): Promise<void> => {
        await api.delete(`/leads/${id}`);
    }
};
