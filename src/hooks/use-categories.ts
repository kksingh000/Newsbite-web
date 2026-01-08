import useSWR from 'swr';
import { api, fetcher } from '@/lib/api';

export interface Category {
    id: string;
    name: string;
    color?: string | null;
    _count?: {
        news: number;
        // Add articles count if available in future
    };
}

export function useCategories() {
    const { data, error, isLoading, mutate } = useSWR<Category[]>('/categories', fetcher);

    const createCategory = async (name: string, color?: string) => {
        try {
            const { data: newCategory } = await api.post('/categories', { name, color });
            await mutate(); // Refresh the list
            return newCategory;
        } catch (err) {
            throw err;
        }
    };

    return {
        categories: data || [],
        isLoading,
        isError: error,
        mutate,
        createCategory
    };
}
