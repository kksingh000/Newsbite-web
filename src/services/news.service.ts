import { api } from '@/lib/api';
// Assuming News type exists or creating a basic interface if not
// We should ideally use a shared type package or import from types/news
import { News } from '@/types/news';

export const newsService = {
    async getAllNews(params?: any) {
        try {
            const queryParams = new URLSearchParams();
            if (params) {
                Object.entries(params).forEach(([key, value]) => {
                    if (value !== undefined && value !== null && value !== '') {
                        queryParams.append(key, String(value));
                    }
                });
            }
            const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

            const response = await api.get<{ data: News[], pagination?: any }>(`/news${queryString}`);
            return Array.isArray(response.data) ? response.data : (response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch news:', error);
            return [];
        }
    },

    async getNewsById(id: string) {
        try {
            const response = await api.get<{ data: News }>(`/news/${id}`);
            return response.data.data;
        } catch (error) {
            console.error(`Failed to fetch news with id ${id}:`, error);
            return null;
        }
    },

    async createNews(newsData: Partial<News>) {
        try {
            const response = await api.post<{ data: News }>('/news', newsData);
            return response.data.data;
        } catch (error) {
            console.error('Failed to create news:', error);
            throw error;
        }
    }
};
