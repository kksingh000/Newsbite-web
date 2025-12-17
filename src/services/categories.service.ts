import { api } from '@/lib/api';
import { Category } from '@/types/category'; // Corrected type name

export const categoriesService = {
    async getAllCategories() {
        const response = await api.get<{ data: Category[] }>('/categories');
        return response.data.data;
    },

    async createCategory(data: { name: string; color?: string }) {
        const response = await api.post<{ data: Category }>('/categories', data);
        return response.data.data;
    }
};
