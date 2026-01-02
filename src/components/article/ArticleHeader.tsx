import React from "react";
import Image from "next/image";
import { getImageUrl } from "@/lib/image-utils";
import { formatArticleDate, formatArticleTime, estimateReadingTime } from "@/lib/article-utils";
import { LayoutSection } from "@/components/LayoutSection";

interface ArticleHeaderProps {
    data: {
        title: string;
        subtitle?: string;
        content: string;
        image_url: string; // Used for "Media Anchor" section if we include it here, but maybe keep separate?
        // Layout has "Header Block" then "Media Anchor". I'll put Media Anchor in a separate component or keep in Layout for now.
        // Let's keep Header strictly text header.
        author_name: string;
        author_avatar?: string;
        published_at: string | Date;
        category: string;
    };
    meta: {
        type: "article" | "news"; // 'article' = Professional Editorial, 'news' = Breaking Update
        badgeLabel: string;
    };
}

export function ArticleHeader({ data, meta }: ArticleHeaderProps) {
    const isNews = meta.type === "news";
    const dateString = formatArticleDate(data.published_at);
    const timeString = formatArticleTime(data.published_at);
    const readingTime = estimateReadingTime(data.content);

    return (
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
                        <span>{readingTime}</span>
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
    );
}
