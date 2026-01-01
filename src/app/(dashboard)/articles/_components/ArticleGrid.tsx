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
          <div key={index} className="space-y-6 animate-pulse">
            <div className="aspect-[16/10] bg-muted/40 rounded-sm" />
            <div className="space-y-3">
              <div className="h-2 w-24 bg-muted/60 rounded-full" />
              <div className="space-y-2">
                <div className="h-6 w-full bg-muted/60 rounded-sm" />
                <div className="h-6 w-4/5 bg-muted/60 rounded-sm" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-32 bg-muted/10 rounded-sm border border-dashed border-border/40 ${className}`}>
        <div className="w-16 h-16 rounded-sm bg-background border border-border/40 flex items-center justify-center mb-8 shadow-sm">
          <Wind size={24} className="text-accent/40 animate-pulse" />
        </div>
        <h3 className="text-xl font-serif font-black tracking-tight text-foreground mb-2">
          Editorial Archive Empty
        </h3>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60 max-w-xs text-center leading-relaxed">
          No reports currently available in this sector. Synchronizing with global bureaus.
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
