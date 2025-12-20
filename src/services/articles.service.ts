import { api } from '@/lib/api';
import { Article } from '@/types/article';

export const articlesService = {
    async getArticles(params?: any) {
        try {
            const queryString = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
            const response = await api.get<{ data: Article[], pagination: any }>(`/articles${queryString}`);
            return response.data.data;
        } catch (error) {
            console.error('Failed to fetch articles:', error);
            return [];
        }
    },

    async getArticleBySlug(slug: string) {
        try {
            const response = await api.get<{ data: Article }>(`/articles/${slug}`);
            return response.data.data;
        } catch (error) {
            console.error('Failed to fetch article by slug:', error);
            // Return null or throw depending on page needs, but for build safety, usually null is safer if handled
            return null;
        }
    },

    async getArticlesByCategory(categoryId: string) {
        try {
            const response = await api.get<{ data: Article[] }>(`/articles/category/${categoryId}`);
            return response.data.data;
        } catch (error) {
            console.error('Failed to fetch articles by category:', error);
            return [];
        }
    },

    async getDashboardData() {
        try {
            const response = await api.get<{ data: Article[] }>('/articles?limit=10');
            const articles = response.data.data;

            // Logic moved from page.tsx
            const categories = Array.from(new Set(articles.map((a) => a.category)));
            const featuredArticles = articles.filter((a) => a.image_url).slice(0, 5);

            return {
                articles,
                categories,
                featuredArticles
            };
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
            return {
                articles: [],
                categories: [],
                featuredArticles: []
            };
        }
    }
};
