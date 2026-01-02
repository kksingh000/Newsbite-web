import useSWR from 'swr';
import { articlesService } from '@/services/articles.service';

export function useArticles(params: any = {}, options: any = {}) {
    const { data, error, isLoading, isValidating } = useSWR(
        ['/articles', JSON.stringify(params)],
        () => articlesService.getArticles(params),
        {
            keepPreviousData: true,
            dedupingInterval: 60000,
            revalidateOnFocus: false,
            ...options
        }
    );

    return {
        articles: data,
        isLoading,
        isValidating,
        isError: error,
    };
}

export function useArticle(slug: string | null, options: any = {}) {
    const { data, error, isLoading } = useSWR(
        slug ? `/articles/${slug}` : null,
        () => articlesService.getArticleBySlug(slug!),
        {
            dedupingInterval: 300000,
            revalidateOnFocus: false,
            keepPreviousData: false, // Don't show stale article while loading new one
            ...options
        }
    );

    return {
        article: data,
        isLoading,
        isError: error,
    };
}
