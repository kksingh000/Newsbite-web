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

    return (
        <article className="min-h-screen bg-background pb-24 overflow-x-hidden">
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

            {/* Direct News Header */}
            <header className="w-full pt-12 md:pt-20 pb-12 border-b border-border/40">
                <div className="container mx-auto px-4 max-w-4xl">
                    <div className="animate-in fade-in slide-in-from-top-8 duration-700 fill-mode-both">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-black tracking-[0.2em] uppercase mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                            </span>
                            Breaking News
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-[1.1] mb-8">
                            {article.title}
                        </h1>

                        {article.subtitle && (
                            <p className="text-lg md:text-xl text-muted-foreground font-inter max-w-3xl leading-relaxed mb-10">
                                {article.subtitle}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-6 md:gap-10 pt-8 border-t border-border/60">
                            <div className="flex items-center gap-3">
                                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-border">
                                    <Image
                                        src={getImageUrl(article.author_avatar)}
                                        alt={article.author_name || 'NewsBite Editor'}
                                        fill
                                        className="object-cover"
                                        sizes="48px"
                                    />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-xs uppercase tracking-wider">{article.author_name || 'NewsBite Team'}</p>
                                    <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest">News Desk</p>
                                </div>
                            </div>

                            <div className="flex flex-col text-left">
                                <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest mb-1">Published On</p>
                                <p className="font-bold text-xs">{new Date(article.published_at || article.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                            </div>

                            <div className="flex flex-col text-left">
                                <p className="text-[9px] text-muted-foreground font-mono uppercase tracking-widest mb-1">Category</p>
                                <p className="font-bold text-xs uppercase tracking-wide">{article.category || 'Global'}</p>
                            </div>

                            <div className="flex flex-col text-left ml-auto hidden md:flex">
                                <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-green-500/10 text-green-600 dark:text-green-400 text-[9px] font-black uppercase tracking-widest border border-green-500/20">
                                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                    Verified
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Standard Media Anchor */}
            <div className="container mx-auto px-4 max-w-4xl mt-12 mb-12 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
                <div className="relative aspect-[16/9] rounded-xl overflow-hidden shadow-2xl border border-border/50">
                    <Image
                        src={getImageUrl(article.image_url)}
                        alt={article.title}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 768px) 100vw, 1000px"
                    />
                </div>
            </div>

            {/* News Body */}
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400 fill-mode-both">
                    <div
                        className="prose prose-zinc dark:prose-invert prose-lg max-w-none 
                        prose-headings:font-serif prose-headings:font-bold prose-headings:tracking-tight 
                        prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6
                        prose-p:leading-[1.8] prose-p:text-foreground/90 prose-p:mb-8 font-inter
                        prose-blockquote:border-l-accent prose-blockquote:bg-accent/5 prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:rounded-r-xl prose-blockquote:font-serif prose-blockquote:italic
                        prose-img:rounded-xl prose-img:shadow-lg"
                        dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
                    />

                    {/* Report Footer */}
                    <div className="mt-16 pt-10 border-t border-border/40 flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="text-xs text-muted-foreground font-inter">
                            Source: <span className="text-foreground font-bold">NewsBite Global News Service</span>.
                            All rights reserved © {new Date().getFullYear()}.
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground">End of Story</span>
                            <div className="h-[1px] w-12 bg-border/40"></div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}
