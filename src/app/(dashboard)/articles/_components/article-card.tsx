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
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative flex flex-col h-full bg-card rounded-[2.5rem] luxury-shadow p-6 transition-all duration-700 hover:-translate-y-2",
        className
      )}
    >
      {/* Visual Header */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-zinc-900/5 mb-8">
        <Link href={`/articles/${article.id}`} className="block h-full group/image">
          <OptimizedImage
            src={article.image_url}
            alt={article.title}
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover/image:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Advanced Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-60 group-hover/image:opacity-100 transition-opacity duration-700" />

          {/* Category Badge */}
          <div className="absolute top-6 left-6 z-20">
            <span className="px-4 py-2 text-[8px] font-black uppercase tracking-[0.25em] rounded-full bg-background/90 backdrop-blur-xl text-foreground border border-white/10 shadow-2xl">
              {article.category}
            </span>
          </div>

          {/* Status Badge */}
          <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2 opacity-0 group-hover/image:opacity-100 transition-all duration-500 translate-y-2 group-hover/image:translate-y-0 text-white">
            <div className="p-1 px-3 rounded-lg bg-white/10 backdrop-blur-md border border-white/10 text-[8px] font-black uppercase tracking-widest">
              Editorial
            </div>
          </div>

        </Link>
      </div>

      {/* Editorial Content */}
      <div className="flex flex-col flex-grow px-2">
        {/* Meta Line */}
        <div className="mono-meta flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Calendar size={12} className="text-accent" />
            <span suppressHydrationWarning>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric'
              })}
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border/40" />
          <div className="flex items-center gap-2">
            <Clock size={12} className="text-accent" />
            <span>{article.read_time}</span>
          </div>
        </div>

        {/* Headline */}
        <Link href={`/articles/${article.id}`} className="group/title">
          <h3 className="text-2xl lg:text-3xl font-serif font-black mb-4 line-clamp-2 leading-[1.15] tracking-tight group-hover/title:text-accent transition-colors duration-500">
            {article.title}
          </h3>
        </Link>

        {/* Narrative Excerpt */}
        <p className="text-sm font-medium text-muted-foreground/70 mb-8 line-clamp-2 leading-[1.8] flex-grow font-sans">
          {article.subtitle}
        </p>

        {/* Signature Line */}
        <div className="flex items-center justify-between pt-6 border-t border-border/40">
          <div className="flex items-center gap-3 group/author cursor-pointer">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-border/50 group-hover/author:ring-2 ring-accent transition-all duration-500 shadow-sm">
              <Image
                src={getImageUrl(article.author_avatar)}
                alt={article.author_name}
                width={40}
                height={40}
                className="object-cover h-full w-full"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-foreground group-hover/author:text-accent transition-colors">{article.author_name}</span>
              <span className="text-[8px] font-bold text-muted-foreground/50 uppercase tracking-widest leading-none">Editorial Desk</span>
            </div>
          </div>

          <Link
            href={`/articles/${article.id}`}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-accent hover:text-white transition-all duration-500 shadow-sm"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ArticleCard;
