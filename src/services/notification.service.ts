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
    async getNotifications(cursor?: string, limit: number = 20) {
        const response = await api.get<NotificationItem[]>('/notifications', {
            params: { cursor, limit }
        });
        return response.data;
    },

    async markAsRead(id: string) {
        await api.post(`/notifications/${id}/read`);
    },

    async getUnreadCount() {
        const response = await api.get<{ count: number }>('/notifications/count');
        return response.data.count;
    }
};
