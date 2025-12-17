import { api } from '@/lib/api';
// Assuming News type exists or creating a basic interface if not
// We should ideally use a shared type package or import from types/news
import { News } from '@/types/news';

export const newsService = {
    async getAllNews() {
        const response = await api.get<{ data: News[] }>('/news');
        return response.data.data;
    },

    async getNewsById(id: string) {
        const response = await api.get<{ data: News }>(`/news/${id}`);
        return response.data.data;
    },

    async createNews(newsData: Partial<News>) {
        const response = await api.post<{ data: News }>('/news', newsData);
        return response.data.data;
    }
};
