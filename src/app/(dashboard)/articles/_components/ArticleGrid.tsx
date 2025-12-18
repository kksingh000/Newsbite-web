"use client";

import { Skeleton } from "@/components/ui/skeleton";
import { Article } from "@/types/article";
import React from "react";
import ArticleCard from "./article-card";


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
      <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 ${className}`}>
        {[...Array(6)].map((_, index) => (
          <div key={index} className="rounded-3xl overflow-hidden bg-card border border-border/50 shadow-sm animate-pulse space-y-4">
            <div className="aspect-[16/10] bg-muted/50" />
            <div className="p-6 space-y-4">
              <div className="h-3 w-20 bg-muted/80 rounded-full" />
              <div className="space-y-2">
                <div className="h-6 w-full bg-muted/80 rounded-lg" />
                <div className="h-6 w-3/4 bg-muted/80 rounded-lg" />
              </div>
              <div className="h-10 w-full bg-muted/40 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className={`flex flex-col items-center justify-center py-20 bg-muted/10 rounded-3xl border-2 border-dashed border-border/50 ${className}`}>
        <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-6">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-muted-foreground"><path d="M12 8V12M12 16H12.01M22 12C22 17.5228 17.5228 22 12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" /></svg>
        </div>
        <h3 className="text-xl font-heading font-black tracking-tighter text-foreground mb-2">
          Pure Silence
        </h3>
        <p className="text-sm font-medium text-muted-foreground max-w-xs text-center">
          No stories found in this section. Try adjusting your search or check back soon for fresh updates.
        </p>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 ${className}`}>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
};

export default ArticleGrid;