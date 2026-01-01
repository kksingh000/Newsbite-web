"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Article } from "@/types/article";
import { getImageUrl } from "@/lib/image-utils";
import { ArrowRight, Clock, PlayCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface HeroMagazineProps {
    articles: Article[];
    className?: string;
}

export function HeroMagazine({ articles, className }: HeroMagazineProps) {
    if (!articles || articles.length === 0) return null;

    const leadArticle = articles[0];
    const sideArticles = articles.slice(1, 5);

    return (
        <div className={cn("grid grid-cols-1 lg:grid-cols-12 gap-0.5 bg-border/40 border border-border/40 overflow-hidden rounded-sm", className)}>
            {/* Lead Story - Takes up 8 cols */}
            <div className="lg:col-span-8 relative group bg-background h-[600px] lg:h-[700px] overflow-hidden">
                <Link href={`/articles/${leadArticle.id}`} className="block h-full w-full relative">
                    <div className="absolute inset-0 z-0">
                        <Image
                            src={getImageUrl(leadArticle.image_url)}
                            alt={leadArticle.title}
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                            priority
                            sizes="(max-width: 1024px) 100vw, 75vw"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    </div>

                    <div className="absolute bottom-0 left-0 p-8 md:p-12 z-10 w-full max-w-4xl">
                        <div className="flex items-center gap-3 mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                            <span className="px-2 py-1 bg-accent text-white text-[10px] font-black uppercase tracking-widest rounded-[1px]">
                                Featured Dispatch
                            </span>
                            <span className="text-[10px] font-bold text-white/80 uppercase tracking-widest flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                Live Update
                            </span>
                        </div>

                        <h1 className="text-3xl md:text-5xl lg:text-7xl font-serif font-black text-white leading-[1.05] tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100 decoration-clone p-1 shadow-black/20">
                            {leadArticle.title}
                        </h1>

                        <p className="text-white/80 font-medium text-lg leading-relaxed max-w-2xl mb-8 line-clamp-3 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                            {leadArticle.subtitle || "Exclusive reporting from our global bureau. Deep dive analysis into the developing situation."}
                        </p>

                        <div className="flex items-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-300">
                            <div className="flex items-center gap-3 text-white/70 text-xs font-mono uppercase tracking-widest">
                                <span>{leadArticle.author_name}</span>
                                <span className="w-px h-3 bg-white/30" />
                                <span>{new Date(leadArticle.date).toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</span>
                            </div>

                            <span className="flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest group-hover:gap-3 transition-all">
                                Read Full Report <ArrowRight size={14} className="text-accent" />
                            </span>
                        </div>
                    </div>
                </Link>
            </div>

            {/* Sidebar Stories - Takes up 4 cols */}
            <div className="lg:col-span-4 grid grid-rows-4 bg-background">
                {sideArticles.map((article, index) => (
                    <Link
                        key={article.id}
                        href={`/articles/${article.id}`}
                        className="group relative flex items-center gap-4 p-6 border-b border-border/40 last:border-b-0 hover:bg-accent/5 transition-colors h-full"
                    >
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                                <span className="text-[9px] font-black text-accent uppercase tracking-widest">
                                    {article.category || "News"}
                                </span>
                                <span className="text-[9px] text-muted-foreground/60 font-mono">
                                    {new Date(article.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                            <h3 className="text-lg font-serif font-bold leading-tight group-hover:text-accent transition-colors line-clamp-2 mb-2">
                                {article.title}
                            </h3>
                            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-1 group-hover:translate-y-0 duration-300">
                                Read Dispatch <ArrowRight size={10} />
                            </div>
                        </div>
                        {article.image_url && (
                            <div className="relative w-24 h-24 flex-shrink-0 bg-muted rounded-[1px] overflow-hidden">
                                <Image
                                    src={getImageUrl(article.image_url)}
                                    alt={article.title}
                                    fill
                                    className="object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    sizes="96px"
                                />
                                {Math.random() > 0.7 && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                                        <PlayCircle size={20} className="text-white/80 drop-shadow-md" />
                                    </div>
                                )}
                            </div>
                        )}
                    </Link>
                ))}

                {/* Fallback to fill grid if less than 4 side articles */}
                {sideArticles.length < 4 && Array.from({ length: 4 - sideArticles.length }).map((_, i) => (
                    <div key={`empty-${i}`} className="p-6 border-b border-border/40 flex items-center justify-center bg-muted/5">
                        <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/30">
                            Bureau Offline
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
