import { newsService } from "@/services/news.service";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Metadata } from "next";
import DOMPurify from "isomorphic-dompurify";
import { getImageUrl } from "@/lib/image-utils";

interface Props {
    params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    try {
        const article = await newsService.getNewsByIdAsArticle(id);
        if (!article) return { title: 'News Not Found' };

        return {
            title: article.title,
            description: article.subtitle || article.content.substring(0, 160),
            openGraph: {
                images: [getImageUrl(article.image_url)],
            },
        };
    } catch (e) {
        return { title: 'News Error' };
    }
}

export default async function NewsDetailPage({ params }: Props) {
    const { id } = await params;
    let article;

    try {
        article = await newsService.getNewsByIdAsArticle(id);
    } catch (e) {
        console.error('Failed to fetch news detail:', e);
    }

    if (!article) {
        notFound();
    }

    const formatDate = (dateStr: string | undefined) => {
        if (!dateStr) return 'Date Unavailable';
        try {
            const date = new Date(dateStr);
            if (isNaN(date.getTime())) return 'Date Unavailable';
            return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        } catch (e) {
            return 'Date Unavailable';
        }
    };

    return (
        <article className="max-w-4xl mx-auto px-4 py-8">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'NewsArticle',
                        headline: article.title,
                        description: article.subtitle || article.content.substring(0, 160),
                        image: [getImageUrl(article.image_url)],
                        datePublished: article.published_at || article.created_at,
                        dateModified: article.updated_at || article.published_at,
                        author: {
                            '@type': 'Person',
                            name: article.author_name || 'NewsBite Team',
                            image: getImageUrl(article.author_avatar),
                        },
                        publisher: {
                            '@type': 'Organization',
                            name: 'NewsBite',
                            logo: {
                                '@type': 'ImageObject',
                                url: 'https://www.newsbite.in/og-default.jpg'
                            }
                        }
                    })
                }}
            />
            <header className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full bg-accent text-accent-foreground shadow-lg">
                        {article.category || 'News'}
                    </span>
                </div>

                <h1 className="text-3xl md:text-5xl font-bold mb-4 font-montserrat leading-tight">{article.title}</h1>

                {article.subtitle && (
                    <p className="text-xl text-muted-foreground mb-4 font-inter">{article.subtitle}</p>
                )}

                <div className="flex items-center space-x-4 mb-6 pt-4 border-t border-border/50">
                    {article.author_avatar && (
                        <div className="relative w-10 h-10 rounded-full overflow-hidden border border-border">
                            <Image
                                src={getImageUrl(article.author_avatar)}
                                alt={article.author_name || 'Author'}
                                fill
                                className="object-cover"
                                sizes="40px"
                            />
                        </div>
                    )}
                    <div>
                        <p className="font-semibold text-foreground">{article.author_name || 'NewsBite Team'}</p>
                        <p className="text-sm text-muted-foreground">
                            {formatDate(article.published_at || article.created_at)}
                        </p>
                    </div>
                </div>

                <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden mb-8 shadow-2xl">
                    <Image
                        src={getImageUrl(article.image_url)}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 1200px, 1200px"
                    />
                </div>
            </header>

            <div
                className="prose prose-lg dark:prose-invert max-w-none font-inter leading-relaxed"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
            />

            <div className="mt-12 pt-8 border-t border-border/50">
                <p className="text-sm text-muted-foreground italic">
                    Categories: {article.category || 'General'}
                </p>
            </div>
        </article>
    );
}
