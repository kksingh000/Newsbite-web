import { api } from '@/lib/api';
import { Article } from '@/types/article';

export const articlesService = {
    async getArticles() {
        const response = await api.get<{ data: Article[] }>('/articles');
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
};
