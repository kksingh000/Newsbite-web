import React from "react";
import Image from "next/image";
import Link from "next/link";
import DOMPurify from "isomorphic-dompurify";
import { getImageUrl } from "@/lib/image-utils";
import { LayoutSection } from "@/components/LayoutSection";

interface ArticleDetailLayoutProps {
    data: {
        id: string;
        title: string;
        subtitle?: string;
        content: string;
        image_url: string;
        image_alt_text?: string;
        author_name: string;
        author_avatar?: string;
        published_at: string | Date;
        category: string;
        updated_at?: string | Date;
    };
    meta: {
        type: "article" | "news"; // 'article' = Professional Editorial, 'news' = Breaking Update
        breadcrumbRoot: { label: string; href: string };
        badgeLabel: string;
    };
}

export function ArticleDetailLayout({ data, meta }: ArticleDetailLayoutProps) {
    const publishDate = new Date(data.published_at);
    const dateString = publishDate.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    const timeString = publishDate.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
    });

    const isNews = meta.type === "news";

    return (
        <article className="min-h-screen bg-background pb-24 overflow-x-hidden">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "NewsArticle",
                        headline: data.title,
                        description: data.subtitle || data.content.substring(0, 160),
                        image: [getImageUrl(data.image_url)],
                        datePublished: data.published_at,
                        dateModified: data.updated_at || data.published_at,
                        author: {
                            "@type": "Person",
                            name: data.author_name,
                            image: getImageUrl(data.author_avatar),
                        },
                        publisher: {
                            "@type": "Organization",
                            name: "NewsBite",
                            logo: {
                                "@type": "ImageObject",
                                url: "https://www.newsbite.in/og-default.jpg",
                            },
                        },
                    }),
                }}
            />

            {/* Breadcrumb Navigation - Adjusted pt to clear fixed header stack (Ticker + Nav + SubBar) */}
            <LayoutSection className="pt-20 md:pt-32 lg:pt-36 pb-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 overflow-x-auto whitespace-nowrap scrollbar-hide">
                    <Link href="/" className="hover:text-accent transition-colors">
                        Home
                    </Link>
                    <span className="opacity-40">/</span>
                    <Link
                        href={meta.breadcrumbRoot.href}
                        className="hover:text-accent transition-colors"
                    >
                        {meta.breadcrumbRoot.label}
                    </Link>
                    <span className="opacity-40">/</span>
                    <span className="text-zinc-400">
                        {data.category || (isNews ? "World Dispatch" : "In-Depth Feature")}
                    </span>
                </div>
            </LayoutSection>

            {/* Editorial Header Block */}
            <LayoutSection className="pb-0 border-none pt-0 md:pt-0">
                <div className="max-w-4xl animate-in fade-in slide-in-from-top-8 duration-700 fill-mode-both">
                    {/* Badge & Read Time Row */}
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                        {isNews ? (
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-white text-[10px] font-black tracking-[0.2em] uppercase shadow-lg shadow-accent/20">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                                </span>
                                {meta.badgeLabel}
                            </div>
                        ) : (
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-accent text-white text-[10px] font-black tracking-[0.2em] uppercase shadow-lg shadow-accent/20">
                                {meta.badgeLabel}
                            </div>
                        )}

                        <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-muted-foreground show-on-mobile">
                            <span className="w-1 h-1 rounded-full bg-accent/40" />
                            <span>{Math.ceil(data.content.length / 1500 + 2)} Min Read</span>
                        </div>
                    </div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-black tracking-tight leading-[1.05] text-foreground mb-6">
                        {data.title}
                    </h1>

                    {data.subtitle && (
                        <p className="text-xl md:text-2xl text-muted-foreground/80 font-inter max-w-3xl leading-relaxed mb-6 italic border-l-4 border-accent pl-8">
                            {data.subtitle}
                        </p>
                    )}

                    <div className="flex flex-wrap items-center gap-8 pt-4 border-t border-border/60">
                        <div className="flex items-center gap-4">
                            <div className="relative w-14 h-14 rounded-full overflow-hidden border border-border/50 shadow-md">
                                <Image
                                    src={getImageUrl(data.author_avatar)}
                                    alt={data.author_name}
                                    fill
                                    className="object-cover"
                                    sizes="56px"
                                />
                            </div>
                            <div className="text-left">
                                <p className="font-black text-sm uppercase tracking-wide">
                                    {data.author_name}
                                </p>
                                <p className="text-[10px] text-accent font-mono uppercase tracking-widest">
                                    {isNews ? "Intelligence Lead" : "Editorial Desk Lead"}
                                </p>
                            </div>
                        </div>

                        <div className="h-10 w-[1px] bg-border/40 hidden md:block"></div>

                        <div className="flex flex-col text-left">
                            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">
                                Last Updated
                            </p>
                            <p className="font-black text-sm">
                                {dateString}
                                <span className="mx-2 opacity-30 text-[10px]">|</span>
                                {timeString}
                            </p>
                        </div>

                        <div className="h-10 w-[1px] bg-border/40 hidden md:block"></div>

                        <div className="flex flex-col text-left">
                            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest mb-1">
                                Section
                            </p>
                            <p className="font-black text-sm uppercase tracking-wide">
                                {data.category}
                            </p>
                        </div>
                    </div>
                </div>
            </LayoutSection>

            {/* Media Anchor */}
            <LayoutSection className="mt-4 mb-8 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both pt-0 pb-0">
                <div
                    className={`relative rounded-sm overflow-hidden shadow-2xl border border-border/40 group ${isNews ? "aspect-[16/9]" : "aspect-[21/9]"}`}
                >
                    <Image
                        src={getImageUrl(data.image_url)}
                        alt={data.image_alt_text || data.title}
                        fill
                        className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                        priority
                        sizes="(max-width: 768px) 100vw, 1400px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40"></div>
                </div>
            </LayoutSection>

            {/* Main Content Layout */}
            < LayoutSection className="pt-0" >
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
                    {/* Sidebar Area - Only showing strict editorial details for 'articles', maybe simpler for 'news'? 
                        User said "identical", so we keep sidebar for both if possible, or we follow previous designs.
                        Previous News design didn't have sidebar.
                        But user said "layout should be same". So we introduce sidebar to News too.
                    */}
                    <aside className="lg:w-1/4 order-2 lg:order-1 flex flex-col gap-12 animate-in fade-in slide-in-from-left-8 duration-1000 delay-500 fill-mode-both">
                        <div className="space-y-8 sticky top-32">
                            <div className="flex flex-col gap-6 px-4">
                                <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">
                                    Circulate {isNews ? "Dispatch" : "Report"}
                                </p>
                                <div className="flex gap-4">
                                    <button className="w-12 h-12 rounded-sm border border-border/40 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 shadow-sm">
                                        {/* Twitter Icon */}
                                        <svg
                                            className="w-4 h-4"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                                        </svg>
                                    </button>
                                    <button className="w-12 h-12 rounded-sm border border-border/40 flex items-center justify-center hover:bg-accent hover:text-white transition-all duration-300 shadow-sm">
                                        {/* Facebook Icon */}
                                        <svg
                                            className="w-4 h-4"
                                            fill="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.761 0 5-2.239 5-5v-14c0-2.761-2.239-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Content Body */}
                    <div className="lg:w-3/4 order-1 lg:order-2 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400 fill-mode-both">
                        <div
                            className="prose prose-zinc dark:prose-invert prose-lg max-w-none 
                            prose-headings:font-serif prose-headings:font-black prose-headings:tracking-tight 
                            prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:text-foreground
                            prose-p:leading-[1.9] prose-p:text-foreground/90 prose-p:mb-8 font-inter
                            prose-blockquote:border-l-accent prose-blockquote:bg-accent/5 prose-blockquote:py-6 prose-blockquote:px-10 prose-blockquote:rounded-r-sm prose-blockquote:font-serif prose-blockquote:italic
                            prose-img:rounded-sm prose-img:shadow-2xl prose-img:border prose-img:border-border/40
                            selection:bg-accent/20 selection:text-accent"
                            dangerouslySetInnerHTML={{
                                __html: DOMPurify.sanitize(data.content),
                            }}
                        />

                        {/* Article Footer */}
                        <div className="mt-20 pt-12 border-t border-border/40 flex flex-col md:flex-row md:items-center justify-between gap-10">
                            <div className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] leading-relaxed">
                                Original reporting from{" "}
                                <span className="text-foreground">
                                    NewsBite {isNews ? "International" : "Editorial Staff"}
                                </span>
                            </div>
                            <div className="flex items-center gap-6">
                                <span className="text-[10px] font-black uppercase tracking-widest text-accent">
                                    End of {isNews ? "Broadcast" : "Dispatch"}
                                </span>
                                <div className="h-[1px] w-24 bg-accent/30"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </LayoutSection >
        </article >
    );
}
