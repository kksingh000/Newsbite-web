"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowUpRight, Plus } from "lucide-react";
import { Article } from "@/types/article";
import { getImageUrl } from "@/lib/image-utils";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  className?: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, className = "" }) => {
  // Calculate reading time roughly
  const readingTime = article.read_time || "4 MIN READ";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative flex flex-col h-full bg-card rounded-sm border border-border/50 p-5 transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-white/5",
        className
      )}
    >
      {/* Visual Header */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-zinc-900/5 mb-6">
        <Link href={`/articles/${article.id}`} className="block h-full group/image">
          <OptimizedImage
            src={article.image_url}
            alt={article.title}
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover/image:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Categories / Tags */}
          <div className="absolute top-4 left-4 z-20">
            <span className="news-badge">
              {article.category}
            </span>
          </div>

          {/* Status Badge */}
          <div className="absolute bottom-4 left-4 z-20">
            <div className="px-2 py-1 rounded-[2px] bg-white/90 backdrop-blur-sm text-[8px] font-black uppercase tracking-widest text-zinc-900 shadow-sm">
              Editorial Feature
            </div>
          </div>

        </Link>
      </div>

      {/* Editorial Content */}
      <div className="flex flex-col flex-grow px-1">
        {/* Meta Line */}
        <div className="mono-meta flex items-center gap-3 mb-4 opacity-70">
          <div className="flex items-center gap-1.5">
            <Calendar size={10} className="text-accent" />
            <span suppressHydrationWarning>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric'
              })}
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border/40" />
          <div className="flex items-center gap-1.5">
            <Clock size={10} className="text-accent" />
            <span className="uppercase">{readingTime}</span>
          </div>
        </div>

        {/* Headline */}
        <Link href={`/articles/${article.id}`} className="group/title">
          <h3 className="text-xl lg:text-2xl font-serif font-bold mb-3 line-clamp-2 leading-[1.25] tracking-tight group-hover/title:text-accent transition-colors duration-300">
            {article.title}
          </h3>
        </Link>

        {/* Narrative Excerpt */}
        <p className="text-xs font-medium text-muted-foreground/80 mb-6 line-clamp-2 leading-[1.7] flex-grow font-sans">
          {article.subtitle}
        </p>

        {/* Signature Line */}
        <div className="flex items-center justify-between pt-5 border-t border-border/40">
          <div className="flex items-center gap-2 group/author cursor-pointer min-w-0">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-border/50 group-hover/author:ring-2 ring-accent transition-all duration-300 flex-shrink-0">
              <Image
                src={getImageUrl(article.author_avatar)}
                alt={article.author_name}
                width={32}
                height={32}
                className="object-cover h-full w-full"
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-[9px] font-black text-foreground group-hover/author:text-accent transition-colors truncate max-w-[120px] sm:max-w-[200px]">
                {article.author_name}
              </span>
              <span className="text-[8px] font-bold text-muted-foreground/50 uppercase tracking-widest leading-none">Editorial Desk</span>
            </div>
          </div>

          <Link
            href={`/articles/${article.id}`}
            className="flex items-center gap-1.5 group/btn flex-shrink-0 ml-4"
          >
            <span className="text-[9px] font-black uppercase tracking-widest text-accent group-hover/btn:underline underline-offset-4 decoration-2 whitespace-nowrap">Read Feature</span>
            <ArrowUpRight size={12} className="text-accent group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ArticleCard;
