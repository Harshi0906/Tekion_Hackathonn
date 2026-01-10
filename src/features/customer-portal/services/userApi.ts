import api from '../../../lib/api';

export interface UserProfile {
    id: string;
    username: string;
    email: string;
    phoneNumber?: string;
    latitude?: number;
    longitude?: number;
    centroidId?: string;
}

export const userApi = {
    /**
     * Get current user profile
     */
    getCurrentUser: async (): Promise<UserProfile> => {
        const response = await api.get<UserProfile>('/users/me');
        return response.data;
    },

    /**
     * Update current user profile
     */
    updateCurrentUser: async (data: Partial<UserProfile>): Promise<UserProfile> => {
        const response = await api.put<UserProfile>('/users/me', data);
        return response.data;
    }
};
