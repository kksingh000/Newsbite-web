import { api } from '@/lib/api';

export interface NotificationItem {
    id: string;
    title: string;
    body: string;
    created_at: string;
    is_read: boolean;
    type: string;
    reference_id?: string;
    image?: string;
}

export const notificationService = {
    async getNotifications() {
        const response = await api.get<NotificationItem[]>('/notifications');
        return response.data;
    },

    async markAsRead(id: string) {
        await api.post(`/notifications/${id}/read`);
    }
};
