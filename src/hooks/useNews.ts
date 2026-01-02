import useSWR from 'swr';
import { newsService } from '@/services/news.service';
import { News } from '@/types/news';

export function useNews(params: any = {}, options: any = {}) {
    const { data, error, isLoading, isValidating } = useSWR(
        ['/news', JSON.stringify(params)],
        () => newsService.getAllNews(params),
        {
            keepPreviousData: true,
            dedupingInterval: 60000, // 1 minute
            revalidateOnFocus: false,
            ...options
        }
    );

    return {
        news: data as News[] | undefined,
        isLoading,
        isValidating,
        isError: error,
    };
}

export function useNewsById(id: string | null, options: any = {}) {
    const { data, error, isLoading } = useSWR(
        id ? `/news/${id}` : null,
        () => newsService.getNewsById(id!),
        {
            dedupingInterval: 300000,
            revalidateOnFocus: false,
            keepPreviousData: false,
            ...options
        }
    );

    return {
        newsItem: data,
        isLoading,
        isError: error,
    };
}
