import { api } from '@/lib/api';
import { Category } from '@/types/category'; // Corrected type name

export const categoriesService = {
    async getAllCategories() {
        try {
            const response = await api.get<{ data: Category[] } | Category[]>('/categories');
            return Array.isArray(response.data) ? response.data : (response.data.data || []);
        } catch (error) {
            console.error('Failed to fetch categories:', error);
            return [];
        }
    },

    async createCategory(data: { name: string; color?: string }) {
        try {
            const response = await api.post<{ data: Category }>('/categories', data);
            return response.data.data;
        }
        catch (error) {
            console.error('Failed to create category:', error);
            throw error;
        }
    }
};
