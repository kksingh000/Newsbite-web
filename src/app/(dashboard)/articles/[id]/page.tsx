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
        <article className="min-h-screen bg-background pb-24 overflow-x-hidden">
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

            {/* Immersive Header Block */}
            <header className="relative w-full py-20 md:py-32 overflow-hidden border-b border-border/40">
                {/* Architectural Grid Background */}
                <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '6rem 6rem' }}></div>
                </div>

                <div className="container relative z-10 mx-auto px-4 max-w-6xl">
                    <div className="max-w-4xl animate-in fade-in slide-in-from-top-12 duration-1000 fill-mode-both">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/10 text-primary text-[10px] font-bold tracking-[0.2em] uppercase mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                            </span>
                            Live Intelligence Dispatch
                        </div>

                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold tracking-tight leading-[1.05] luxury-gradient-text mb-8">
                            {article.title}
                        </h1>

                        {article.subtitle && (
                            <p className="text-xl md:text-2xl text-muted-foreground font-inter max-w-3xl leading-relaxed mb-12">
                                {article.subtitle}
                            </p>
                        )}

                        <div className="flex flex-wrap items-center gap-8 pt-10 border-t border-border/60">
                            <div className="flex items-center gap-4">
                                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-background luxury-shadow">
                                    <Image
                                        src={getImageUrl(article.author_avatar)}
                                        alt={article.author_name}
                                        fill
                                        className="object-cover"
                                        sizes="56px"
                                    />
                                </div>
                                <div>
                                    <p className="font-bold text-sm tracking-wide uppercase">{article.author_name}</p>
                                    <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Global Correspondent</p>
                                </div>
                            </div>

                            <div className="h-10 w-[1px] bg-border/40 hidden md:block"></div>

                            <div className="flex flex-col">
                                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">Authenticated</p>
                                <p className="font-bold text-sm">{new Date(article.published_at || article.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                            </div>

                            <div className="h-10 w-[1px] bg-border/40 hidden md:block"></div>

                            <div className="flex flex-col">
                                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">Category</p>
                                <p className="font-bold text-sm uppercase tracking-wide">{article.category_name || 'Global'}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            {/* Cinematic Hero Image */}
            <div className="container mx-auto px-4 max-w-7xl -mt-12 md:-mt-20 mb-20 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both">
                <div className="relative aspect-[21/9] rounded-2xl overflow-hidden luxury-shadow border border-border/50 group">
                    <Image
                        src={getImageUrl(article.image_url)}
                        alt={article.image_alt_text || article.title}
                        fill
                        className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 1400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-40"></div>
                </div>
            </div>

            {/* Main Content Layout */}
            <div className="container mx-auto px-4 max-w-7xl">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 max-w-6xl mx-auto">
                    {/* Content Sidebar */}
                    <aside className="lg:w-1/4 order-2 lg:order-1 flex flex-col gap-12 animate-in fade-in slide-in-from-left-8 duration-1000 delay-500 fill-mode-both">
                        <div className="space-y-8 sticky top-32">
                            <div className="p-8 rounded-[2rem] border border-border/40 bg-card/30 backdrop-blur-xl luxury-shadow">
                                <h3 className="text-[10px] font-bold uppercase tracking-[0.3em] mb-6 text-primary">Contextual Data</h3>
                                <div className="space-y-6">
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Reading Time</span>
                                        <span className="font-bold text-sm text-foreground">Estimated 7 Minutes</span>
                                    </div>
                                    <div className="flex flex-col gap-1">
                                        <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Verification</span>
                                        <span className="font-bold text-sm text-foreground flex items-center gap-2">
                                            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                                            Nexus Verified
                                        </span>
                                    </div>
                                    <div className="flex flex-col gap-1 pt-4 border-t border-border/20">
                                        <span className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">System Hash</span>
                                        <span className="font-mono text-[10px] opacity-40 truncate">NB-{article.id}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col items-center gap-4 text-center px-4">
                                <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">Share Transmission</p>
                                <div className="flex gap-4">
                                    <button className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" /></svg>
                                    </button>
                                    <button className="w-10 h-10 rounded-full border border-border/40 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Content Body */}
                    <div className="lg:w-3/4 order-1 lg:order-2 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-400 fill-mode-both">
                        <div
                            className="prose prose-zinc dark:prose-invert prose-lg max-w-none 
                            prose-headings:font-serif prose-headings:font-bold prose-headings:tracking-tight 
                            prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:luxury-gradient-text
                            prose-p:leading-[1.8] prose-p:text-foreground/80 prose-p:mb-8 font-inter
                            prose-blockquote:border-l-primary prose-blockquote:bg-primary/5 prose-blockquote:py-2 prose-blockquote:px-8 prose-blockquote:rounded-r-2xl prose-blockquote:font-serif prose-blockquote:italic
                            prose-img:rounded-2xl prose-img:luxury-shadow
                            selection:bg-primary/20 selection:text-primary"
                            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.content) }}
                        />

                        {/* Article Footer */}
                        <div className="mt-20 pt-12 border-t border-border/40 flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div className="text-sm text-muted-foreground font-inter">
                                Reported from <span className="text-foreground font-bold">NewsBite Intelligence Nexus</span>.
                                All rights reserved © {new Date().getFullYear()}.
                            </div>
                            <div className="flex items-center gap-6">
                                <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">End Transmission</span>
                                <div className="h-[1px] w-20 bg-border/40"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

