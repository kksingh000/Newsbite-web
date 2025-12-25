
import { api } from '@/lib/api';

export interface Report {
    id: string;
    news_id?: string;
    article_id?: string;
    user_id?: string;
    title?: string;
    reason?: string;
    created_at: string;
    user?: {
        email: string;
        display_name: string | null;
        avatar_url: string | null;
    };
    news?: {
        title: string;
        id: string;
    };
    article?: {
        title: string;
        id: string;
    };
}

export const reportsService = {
    async getAll() {
        try {
            const response = await api.get<Report[]>('/reports');
            return response.data || [];
        } catch (error) {
            console.error('Failed to fetch reports:', error);
            return [];
        }
    },

    async getStats() {
        const reports = await this.getAll();

        const total = reports.length;
        const recent = reports.filter(r => {
            const date = new Date(r.created_at);
            const w = new Date();
            w.setDate(w.getDate() - 7);
            return date > w;
        }).length;

        // Group by reason
        const reasonCounts: Record<string, number> = {};
        reports.forEach(r => {
            const reason = r.reason || 'Other';
            reasonCounts[reason] = (reasonCounts[reason] || 0) + 1;
        });

        const topReasons = Object.entries(reasonCounts)
            .sort((a, b) => b[1] - a[1])
            .map(([name, value]) => ({ name, value }));

        return {
            total,
            recent,
            topReasons
        };
    }
};
