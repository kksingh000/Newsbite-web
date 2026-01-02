import useSWR from 'swr';
import { api } from '@/lib/api';

interface SearchResult {
    id: string;
    title: string;
    content: string;
    category: string | null;
    published_at: string | null;
    created_at: string;
    image_url: string | null;
}

const searchFetcher = (url: string) => api.get<SearchResult[]>(url).then(res => res.data);

export function useSearch(query: string) {
    const { data, error, isLoading } = useSWR(
        query.trim() ? `/news/search?q=${encodeURIComponent(query.trim())}` : null,
        searchFetcher,
        {
            keepPreviousData: false, // Don't show old results for new query
            dedupingInterval: 60000, // Cache results for same query for 1 min
        }
    );

    return {
        results: data || [],
        isLoading,
        isError: error
    };
}
