import { Article } from "@/types/article";

/**
 * Groups articles by their category.
 * @param articles List of articles
 * @returns Record of category -> articles[]
 */
export function groupArticlesByCategory(articles: Article[]): Record<string, Article[]> {
    return articles.reduce((acc, article) => {
        const category = article.category || 'Uncategorized';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(article);
        return acc;
    }, {} as Record<string, Article[]>);
}

/**
 * Extracts unique categories from a list of articles.
 * @param articles List of articles
 * @returns Array of unique category names
 */
export function getUniqueCategories(articles: Article[]): string[] {
    return Array.from(new Set(articles.map((a) => a.category).filter(Boolean))) as string[];
}

/**
 * Estimates reading time for an article content.
 * @param content HTML or text content
 * @returns formatted string e.g. "5 Min Read"
 */
export function estimateReadingTime(content: string): string {
    if (!content) return "1 Min Read";
    const text = content.replace(/<[^>]*>/g, ''); // strip tags
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / 200); // 200 words per minute
    return `${minutes} Min Read`;
}

/**
 * Formats a date string for display.
 * @param dateStr Date string or object
 * @returns Formatted date string
 */
export function formatArticleDate(dateStr: string | Date): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
}

/**
 * Formats a time string for display.
 * @param dateStr Date string or object
 * @returns Formatted time string
 */
export function formatArticleTime(dateStr: string | Date): string {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });
}
