import api from '../../../lib/api';
import { Dealership } from '../types/dealership.types';

export const dealershipApi = {
    /**
     * Get all dealerships
     */
    getAllDealerships: async (): Promise<Dealership[]> => {
        const response = await api.get<Dealership[]>('/api/dealerships');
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
};
