"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Article } from "@/types/article";
import { getImageUrl } from "@/lib/image-utils";
import { Play, Share2, MoreVertical, Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface NewsShortsProps {
    articles: Article[];
    className?: string;
}

export function NewsShorts({ articles, className }: NewsShortsProps) {
    if (!articles || articles.length === 0) return null;

    // Use a subset for shorts if not specifically curated
    const stories = articles.slice(0, 10);

    return (
        <div className={cn("w-full py-8", className)}>
            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 mb-8 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center animate-pulse">
                        <Play fill="white" className="text-white ml-0.5" size={14} />
                    </div>
                    <h2 className="text-2xl font-black uppercase tracking-tighter">NewsBite <span className="text-accent">Shorts</span></h2>
                </div>
                <Link href="/shorts" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-colors">
                    View All Reels
                </Link>
            </div>

            <div className="overflow-x-auto pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-hide">
                <div className="flex gap-4 sm:gap-6 px-4 sm:px-8 lg:px-12 w-max">
                    {stories.map((story) => (
                        <Link
                            key={story.id}
                            href={`/articles/${story.id}`}
                            className="group relative w-[280px] h-[500px] flex-shrink-0 bg-zinc-900 rounded-xl overflow-hidden shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 border border-white/5"
                        >
                            <Image
                                src={getImageUrl(story.image_url)}
                                alt={story.title}
                                fill
                                className="object-cover opacity-80 group-hover:opacity-60 group-hover:scale-110 transition-all duration-700"
                            />

                            {/* Gradient Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/90" />

                            {/* UI Elements */}
                            <div className="absolute top-4 right-4 flex flex-col gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-4 group-hover:translate-x-0">
                                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Heart className="text-white" size={20} />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <Share2 className="text-white" size={20} />
                                </button>
                                <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-colors">
                                    <MoreVertical className="text-white" size={20} />
                                </button>
                            </div>

                            {/* Center Play Button */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/30">
                                    <Play fill="white" className="text-white ml-1" size={32} />
                                </div>
                            </div>

                            {/* Bottom Content */}
                            <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                                <span className="inline-block px-2 py-1 mb-3 rounded-[2px] bg-red-600 text-white text-[9px] font-black uppercase tracking-wider shadow-lg">
                                    {story.category}
                                </span>
                                <h3 className="text-white font-serif font-black text-xl leading-tight mb-3 line-clamp-3 drop-shadow-lg">
                                    {story.title}
                                </h3>
                                <p className="text-zinc-300 text-xs font-medium line-clamp-2 mb-4 leading-relaxed">
                                    {story.subtitle}
                                </p>
                                <div className="flex items-center gap-2">
                                    <div className="w-6 h-6 rounded-full bg-zinc-800 border border-white/10 relative overflow-hidden">
                                        <Image
                                            src={getImageUrl(story.author_avatar)}
                                            alt={story.author_name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                    <span className="text-[10px] font-bold text-white uppercase tracking-wider">{story.author_name}</span>
                                </div>
                            </div>

                            {/* Progress Bar Mockup */}
                            <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
                                <div className="h-full bg-red-600 w-[30%]" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
