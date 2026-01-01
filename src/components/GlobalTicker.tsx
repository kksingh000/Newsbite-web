"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { articlesService } from "@/services/articles.service";

export function GlobalTicker() {
    const [headlines, setHeadlines] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHeadlines = async () => {
            try {
                const data = await articlesService.getTopHeadlines();
                setHeadlines(data);
            } catch (error) {
                console.error("Failed to fetch ticker headlines", error);
            } finally {
                setLoading(false);
            }
        };

        fetchHeadlines();
    }, []);

    if (loading) return (
        <div className="w-full bg-zinc-950 text-white border-b border-border/20 h-10 flex items-center px-4 overflow-hidden">
            <div className="flex items-center gap-2 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-accent/50" />
                <span className="text-[10px] uppercase tracking-widest font-mono text-white/50">Initializing Stream link...</span>
            </div>
        </div>
    );

    if (headlines.length === 0) return null;

    return (
        <div className="w-full bg-zinc-950 text-white border-b border-white/10 h-10 flex items-center relative overflow-hidden z-20">
            {/* Label */}
            <div className="flex-shrink-0 bg-accent px-4 h-full flex items-center z-10 shadow-[4px_0_15px_rgba(0,0,0,0.5)]">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white flex gap-2 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                    LIVE
                </span>
            </div>

            {/* Ticker Content */}
            <div className="flex-1 overflow-hidden relative h-full flex items-center">
                <div className="flex whitespace-nowrap animate-marquee hover:pause-animation items-center">
                    {/* Double the list for seamless loop */}
                    {[...headlines, ...headlines].map((item, i) => (
                        <Link
                            key={`${item.id}-${i}`}
                            href={`/news/${item.id}`}
                            className="inline-flex items-center group mx-6"
                        >
                            <span className="text-[10px] text-accent font-bold uppercase tracking-wider mr-3 group-hover:underline">
                                {item.category} :
                            </span>
                            <span className="text-xs font-medium text-zinc-300 group-hover:text-white transition-colors">
                                {item.title}
                            </span>
                            <span className="ml-6 text-zinc-700">///</span>
                        </Link>
                    ))}
                </div>
            </div>

            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />
        </div>
    );
}
