import { api } from '@/lib/api';
import { Article } from '@/types/article';

export const articlesService = {
    async getArticles(params?: any) {
        try {
            const cleanParams = Object.entries(params || {})
                .filter(([_, v]) => v !== undefined && v !== null && v !== '')
                .reduce((acc, [k, v]) => ({ ...acc, [k]: String(v) }), {});

            const queryParams = new URLSearchParams(cleanParams);
            const queryString = params ? '?' + queryParams.toString() : '';

            // Parallel execution for better performance
            const fetchArticles = api.get<{ data: Article[], pagination: any }>(`/articles${queryString}`);

            // Only fetch news if no category is selected (All view) or if specifically requested
            const shouldFetchNews = !params?.category;
            const fetchNews = shouldFetchNews
                ? api.get<{ data: any[] }>(`/news${queryString}`)
                : Promise.resolve(null);

            const [articlesResult, newsResult] = await Promise.allSettled([fetchArticles, fetchNews]);

            let articles: Article[] = [];

            // Process Articles Result
            if (articlesResult.status === 'fulfilled') {
                articles = articlesResult.value.data.data;
            } else {
                console.warn('Failed to fetch articles');
            }

            // Process News Result and Merge
            if (shouldFetchNews && newsResult.status === 'fulfilled' && newsResult.value) {
                try {
                    const newsList = newsResult.value.data.data || [];
                    const mappedNews = newsList.map((n: any) => ({
                        id: n.id,
                        title: n.title,
                        subtitle: n.content ? n.content.substring(0, 150) + '...' : '',
                        content: n.content || '',
                        category: n.category || 'General',
                        image_url: n.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop',
                        date: n.published_at || n.created_at,
                        read_time: '3 min read',
                        author_name: 'Newsbite Team',
                        author_avatar: 'https://ui-avatars.com/api/?name=Newsbite+Team&background=random',
                        slug: n.id,
                        status: 'published' as const,
                        tags: [],
                    }));

                    articles = [...articles, ...mappedNews].sort((a, b) =>
                        new Date(b.date).getTime() - new Date(a.date).getTime()
                    );
                } catch (e) {
                    console.error('Error mapping news data', e);
                }
            }

            return {
                articles,
                pagination: (articlesResult.status === 'fulfilled' && articlesResult.value.data.pagination) || { page: 1, totalPages: 1, total: articles.length }
            };
        } catch (error) {
            console.error('Failed to fetch articles:', error);
            return { articles: [], pagination: { page: 1, totalPages: 1, total: 0 } };
        }
    },

    async getArticleBySlug(slug: string) {
        try {
            // Check if input is a valid UUID
            const isUUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);

            if (isUUID) {
                // 1. Try finding in Articles DB (Standard)
                try {
                    const response = await api.get(`/articles/${slug}`, { suppressError: true } as any);
                    // Handle unwrapped response from backend getById
                    const article = (response.data as any).data || response.data;
                    if (article && article.id) return article;
                } catch (err) {
                    // Ignore, proceed to fallback
                }

                // 2. Fallback to News DB (Mobile Content)
                try {
                    const response = await api.get(`/news/${slug}`);
                    const n = (response.data as any).data || response.data;

                    if (n && n.id) {
                        return {
                            id: n.id,
                            title: n.title,
                            subtitle: n.content ? n.content.substring(0, 150) + '...' : '',
                            content: (n.content || '').replace(/\n/g, '<br/>'),
                            category: n.category || 'General',
                            image_url: n.image_url || 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?q=80&w=2070&auto=format&fit=crop',
                            date: n.published_at || n.created_at || new Date().toISOString(),
                            published_at: n.published_at || n.created_at || new Date().toISOString(),
                            created_at: n.created_at || n.published_at || new Date().toISOString(),
                            read_time: '3 min read',
                            author_name: 'Newsbite Team',
                            author_avatar: 'https://ui-avatars.com/api/?name=Newsbite+Team&background=random',
                            slug: n.id,
                            status: 'published',
                            tags: [],
                        } as unknown as Article;
                    }
                } catch (e) {
                    console.error('Failed to fetch fallback news:', e);
                }
            } else {
                // 3. Try fetching by text slug
                const response = await api.get(`/articles/slug/${slug}`);
                return (response.data as any).data || response.data;
            }
            return null;
        } catch (error) {
            console.error('Failed to fetch article by slug:', error);
            return null;
        }
    },

    async getArticlesByCategory(categoryId: string) {
        try {
            const response = await api.get<{ data: Article[] }>(`/articles/category/${categoryId}`);
            return response.data.data;
        } catch (error) {
            console.error('Failed to fetch articles by category:', error);
            return [];
        }
    },

    async getDashboardData() {
        try {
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
        } catch (error) {
            console.error('Failed to fetch dashboard data:', error);
            return {
                articles: [],
                categories: [],
                featuredArticles: []
            };
        }
    },

    async getTopHeadlines() {
        try {
            // Fetch latest 5 news items for the ticker
            const response = await api.get<{ data: any[] }>('/news?limit=5');
            const newsList = Array.isArray(response.data) ? response.data : (response.data.data || []);

            return newsList.map((n: any) => ({
                id: n.id,
                title: n.title,
                category: n.category || 'News'
            }));
        } catch (error) {
            console.error('Failed to fetch top headlines:', error);
            return [];
        }
    }
};
