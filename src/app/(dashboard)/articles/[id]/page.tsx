import { articlesService } from "@/services/articles.service";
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
        const article = await articlesService.getArticleBySlug(id);
        if (!article) return { title: 'Article Not Found' };

        return {
            title: article.title,
            description: article.subtitle || article.meta_description,
            openGraph: {
                images: [getImageUrl(article.image_url)],
            },
        };
    } catch (e) {
        return { title: 'Article Error' };
    }
}

export default async function ArticlePage({ params }: Props) {
    const { id } = await params;
    let article;

    try {
        article = await articlesService.getArticleBySlug(id);
    } catch (e) {
        console.error('Failed to fetch article:', e);
    }

    if (!article) {
        notFound();
    }

    return (
        <article className="max-w-4xl mx-auto px-4 py-8">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        '@context': 'https://schema.org',
                        '@type': 'NewsArticle',
                        headline: article.title,
                        description: article.subtitle || article.meta_description,
                        image: [getImageUrl(article.image_url)],
                        datePublished: article.published_at || article.created_at,
                        dateModified: article.updated_at || article.published_at,
                        author: {
                            '@type': 'Person',
                            name: article.author_name,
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
                <h1 className="text-3xl md:text-5xl font-bold mb-4 font-montserrat">{article.title}</h1>
                {article.subtitle && (
                    <p className="text-xl text-muted-foreground mb-4 font-inter">{article.subtitle}</p>
                )}

                <div className="flex items-center space-x-4 mb-6">
                    {article.author_avatar && (
                        <div className="relative w-10 h-10 rounded-full overflow-hidden">
                            <Image
                                src={getImageUrl(article.author_avatar)}
                                alt={article.author_name}
                                fill
                                className="object-cover"
                                sizes="40px"
                            />
                        </div>
                    )}
                    <div>
                        <p className="font-semibold">{article.author_name}</p>
                        <p className="text-sm text-muted-foreground">{new Date(article.published_at || article.created_at).toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="relative w-full h-[400px] md:h-[500px] rounded-xl overflow-hidden mb-8">
                    <Image
                        src={getImageUrl(article.image_url)}
                        alt={article.image_alt_text || article.title}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 1200px, 1200px"
                    />
                </div>
            </header>

            <div
                className="prose prose-lg dark:prose-invert max-w-none font-inter"
                dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
            />
        </article>
    );
}
