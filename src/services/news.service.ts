import { api } from '@/lib/api';
// Assuming News type exists or creating a basic interface if not
// We should ideally use a shared type package or import from types/news
import { News } from '@/types/news';

import { Article } from '@/types/article';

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
            // Handle both { data: { ... } } and directly { ... }
            return (response.data as any).data || response.data;
        } catch (error) {
            console.error(`Failed to fetch news with id ${id}:`, error);
            return null;
        }
    },

    async getNewsByIdAsArticle(id: string): Promise<Article | null> {
        try {
            const n = await this.getNewsById(id);
            if (!n) return null;

            return {
                id: n.id,
                title: n.title,
                subtitle: n.content ? n.content.substring(0, 150) + '...' : '',
                content: (n.content || '').replace(/\n/g, '<br/>'),
                category: n.category || 'General',
                image_url: n.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop',
                date: n.published_at || n.created_at || new Date().toISOString(),
                published_at: n.published_at || n.created_at || new Date().toISOString(),
                created_at: n.created_at || n.published_at || new Date().toISOString(),
                read_time: '3 min read',
                author_name: 'Newsbite Team',
                author_avatar: 'https://ui-avatars.com/api/?name=Newsbite+Team&background=random',
                slug: n.id,
                status: 'published',
                tags: [],
            } as unknown as Article;
        } catch (error) {
            console.error(`Failed to fetch and map news with id ${id}:`, error);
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
