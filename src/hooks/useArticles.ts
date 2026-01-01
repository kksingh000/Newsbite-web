import useSWR from 'swr';
import { articlesService } from '@/services/articles.service';

export function useArticles() {
    const { data, error, isLoading } = useSWR('/articles', () => articlesService.getArticles({}));

    return {
        articles: data,
        isLoading,
        isError: error,
    };
}

export function useArticle(slug: string | null) {
    const { data, error, isLoading } = useSWR(
        slug ? `/articles/${slug}` : null,
        () => articlesService.getArticleBySlug(slug!)
    );

    return {
        article: data,
        isLoading,
        isError: error,
    };
}
