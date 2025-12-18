import { api } from '@/lib/api';
import { Article } from '@/types/article';

export const articlesService = {
    async getArticles(params?: any) {
        const queryString = params ? '?' + new URLSearchParams(params as Record<string, string>).toString() : '';
        const response = await api.get<{ data: Article[], pagination: any }>(`/articles${queryString}`);
        return response.data.data;
    },

    async getArticleBySlug(slug: string) {
        const response = await api.get<{ data: Article }>(`/articles/${slug}`);
        return response.data.data;
    },

    async getArticlesByCategory(categoryId: string) {
        const response = await api.get<{ data: Article[] }>(`/articles/category/${categoryId}`);
        return response.data.data;
    },

    async getDashboardData() {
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
    }
};
