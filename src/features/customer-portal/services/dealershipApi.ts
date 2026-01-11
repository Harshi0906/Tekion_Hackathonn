import api from '../../../lib/api';
import { Dealership } from '../types/dealership.types';

export const dealershipApi = {
    /**
     * Get all dealerships
     */
    getAllDealerships: async (centroidId?: string): Promise<Dealership[]> => {
        const response = await api.get<Dealership[]>('/api/dealerships', {
            params: { centroidId }
        });
        return response.data;
    },

    /**
     * Get dealership by ID
     */
    getDealershipById: async (id: string): Promise<Dealership> => {
        const response = await api.get<Dealership>(`/api/dealerships/${id}`);
        return response.data;
    },

    /**
     * Get nearby dealerships
     */
    getNearbyDealerships: async (lat: number, lng: number, radius: number = 50): Promise<Dealership[]> => {
        const response = await api.get<Dealership[]>('/api/dealerships/nearby', {
            params: { lat, lng, radius }
        });
        return response.data;
    },

    /**
     * Get dealerships for the current authenticated user
     * Uses the user's location/centroid with expanded grid search
     */
    getDealershipsForCurrentUser: async (radius: number = 5): Promise<Dealership[]> => {
        const response = await api.get<Dealership[]>('/api/dealerships/for-me', {
            params: { radius }
        });
        return response.data;
    },

    /**
     * Create a new dealership
     */
    createDealership: async (data: Partial<Dealership>): Promise<Dealership> => {
        const response = await api.post<Dealership>('/api/dealerships', data);
        return response.data;
    },

    /**
     * Update an existing dealership
     */
    updateDealership: async (id: string, data: Partial<Dealership>): Promise<Dealership> => {
        const response = await api.put<Dealership>(`/api/dealerships/${id}`, data);
        return response.data;
    },

    /**
     * Delete a dealership
     */
    deleteDealership: async (id: string): Promise<void> => {
        await api.delete(`/api/dealerships/${id}`);
    }
};
