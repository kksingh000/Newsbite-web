
import { MetadataRoute } from 'next';
import { articlesService } from '@/services/articles.service';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const baseUrl = 'https://www.newsbite.in';

    // Static pages
    const staticPages = [
        '',
        '/news',
        '/articles',
        '/about',
        '/team',
        '/contact',
        '/login',
        '/signup'
    ].map(route => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1 : 0.8,
    }));

    // Dynamic Article Pages
    // Fetch latest 100 articles for sitemap
    // Note: In a real large scale app, we might need pagination or split sitemaps
    let articleUrls: MetadataRoute.Sitemap = [];

    // TEMPORARY FIX: Disable API call during build to prevent 504 Timeout
    // Once the backend is fully accessible via the public domain within the build environment, 
    // we can uncomment this.
    /*
    try {
        const articles = await articlesService.getArticles({ page: 1, limit: 100, status: 'publish' });
        articleUrls = (articles || []).map((article: any) => ({
            url: `${baseUrl}/articles/${article.slug}`,
            lastModified: new Date(article.updated_at || article.published_at || article.created_at),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        }));
    } catch (error) {
        console.error('Failed to generate article sitemap:', error);
    }
    */

    return [...staticPages, ...articleUrls];
}
