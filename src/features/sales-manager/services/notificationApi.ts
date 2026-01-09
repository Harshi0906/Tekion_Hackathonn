import api from '../../../lib/api';

export interface Notification {
    id: string;
    recipientId: string;
    title: string;
    message: string;
    read: boolean;
    createdAt: string;
}

export const notificationApi = {
    /**
     * Get user notifications
     */
    getUserNotifications: async (): Promise<Notification[]> => {
        const response = await api.get<Notification[]>('/notifications');
        return response.data;
    },

    /**
     * Mark notification as read
     */
    markAsRead: async (id: string): Promise<Notification> => {
        const response = await api.put<Notification>(`/notifications/${id}/read`);
        return response.data;
    }
};
