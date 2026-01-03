import useSWR from 'swr';
import { api } from '@/lib/api';

export type SearchMode = 'news' | 'articles' | 'global' | 'admin';

export interface SearchResult {
    id: string;
    title: string; // or name/email for users
    subtitle?: string; // for articles/news
    content?: string;
    category?: string | { name: string };
    published_at?: string | null;
    created_at?: string;
    image_url?: string | null;
    type?: 'news' | 'article' | 'category' | 'user'; // For global/admin results
    // User specific
    email?: string;
    display_name?: string;
    role?: string;
}

const searchFetcher = (url: string) => api.get<SearchResult[]>(url).then(res => res.data);

export function useSearch(query: string, mode: SearchMode = 'news') {
    const endpoints = {
        news: '/search/news',
        articles: '/search/articles',
        global: '/search/global',
        admin: '/search/admin'
    };

    const endpoint = endpoints[mode];

    const { data, error, isLoading } = useSWR(
        query.trim() ? `${endpoint}?q=${encodeURIComponent(query.trim())}` : null,
        searchFetcher,
        {
            keepPreviousData: false,
            dedupingInterval: 60000,
        }
    );

    return {
        results: data || [],
        isLoading,
        isError: error
    };
}
