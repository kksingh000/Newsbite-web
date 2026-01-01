"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Article } from "@/types/article";
import React from "react";
import ArticleCard from "./article-card";
import { SearchX, Wind } from "lucide-react";


interface ArticleGridProps {
  articles: Article[];
  loading?: boolean;
  className?: string;
}

const ArticleGrid: React.FC<ArticleGridProps> = ({
  articles,
  loading = false,
  className = ""
}) => {
  if (loading) {
    return (
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 ${className}`}>
        {[...Array(6)].map((_, index) => (
          <div key={index} className="space-y-8 animate-pulse">
            <div className="aspect-[4/3] bg-zinc-900/10 rounded-[2rem]" />
            <div className="space-y-4 px-2">
              <div className="h-2 w-24 bg-zinc-900/10 rounded-full" />
              <div className="space-y-3">
                <div className="h-8 w-full bg-zinc-900/10 rounded-xl" />
                <div className="h-8 w-4/5 bg-zinc-900/10 rounded-xl" />
              </div>
              <div className="pt-6 flex justify-between items-center">
                <div className="h-8 w-24 bg-zinc-900/5 rounded-full" />
                <div className="h-8 w-8 bg-zinc-900/5 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-32 bg-zinc-950/5 rounded-[3rem] border border-dashed border-border/40 ${className}`}>
        <div className="w-20 h-20 bg-background rounded-3xl flex items-center justify-center mb-8 shadow-xl border border-border/50">
          <Wind size={32} className="text-accent opacity-40 animate-pulse" />
        </div>
        <h3 className="text-3xl font-serif font-black tracking-tight text-foreground mb-4">
          Atmospheric Silence
        </h3>
        <p className="text-sm font-black uppercase tracking-[0.2em] text-muted-foreground/60 max-w-xs text-center leading-relaxed">
          No dispatches available in this sector. Synchronizing and expanding search parameters.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-14 ${className}`}>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
};

export default ArticleGrid;
