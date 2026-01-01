"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowUpRight, Plus } from "lucide-react";
import { Article } from "@/types/article";
import { getImageUrl } from "@/lib/image-utils";
import { OptimizedImage } from "@/components/ui/optimized-image";
import { motion } from "framer-motion";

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
      className={`group relative flex flex-col h-full bg-card border-none transition-all duration-700 ${className}`}
    >
      {/* Visual Header */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] luxury-shadow">
        <Link href={`/articles/${article.id}`} className="block h-full group/image">
          <OptimizedImage
            src={article.image_url}
            alt={article.title}
            className="object-cover transition-transform duration-[1.5s] ease-out group-hover/image:scale-110 group-hover/image:rotate-1"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Advanced Gradient Mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent opacity-0 group-hover/image:opacity-100 transition-opacity duration-700" />

          {/* Floating Category */}
          <div className="absolute top-6 left-6 z-20">
            <span className="px-5 py-2 text-[9px] font-black uppercase tracking-[0.2em] rounded-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl text-foreground border border-white/20 shadow-2xl">
              {article.category}
            </span>
          </div>

          {/* Interaction Trigger */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/image:opacity-100 transition-all duration-700 transform scale-90 group-hover/image:scale-100">
            <div className="w-14 h-14 bg-accent text-white rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(var(--accent),0.5)]">
              <Plus size={24} strokeWidth={3} className="group-hover/image:rotate-90 transition-transform duration-500" />
            </div>
          </div>
        </Link>
      </div>

      {/* Editorial Content */}
      <div className="flex flex-col flex-grow pt-8 px-2">
        {/* Meta Line */}
        <div className="flex items-center gap-4 mb-4 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
          <div className="flex items-center gap-2">
            <Calendar size={12} className="text-accent" />
            <span suppressHydrationWarning>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short', day: 'numeric'
              })}
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border" />
          <div className="flex items-center gap-2">
            <Clock size={12} className="text-accent" />
            <span>{article.read_time}</span>
          </div>
        </div>

        {/* Headline */}
        <Link href={`/articles/${article.id}`} className="group/title">
          <h3 className="text-2xl lg:text-3xl font-serif font-black mb-4 line-clamp-2 leading-[1.1] tracking-tight group-hover/title:text-accent transition-colors duration-500">
            {article.title}
          </h3>
        </Link>

        {/* Narrative Excerpt */}
        <p className="text-sm font-medium text-muted-foreground/80 mb-8 line-clamp-2 leading-relaxed flex-grow font-sans">
          {article.subtitle}
        </p>

        {/* Signature Line */}
        <div className="flex items-center justify-between pt-6 border-t border-border/40">
          <div className="flex items-center gap-3 group/author cursor-pointer">
            <div className="w-9 h-9 rounded-full overflow-hidden border border-border/50 group-hover/author:border-accent group-hover/author:scale-105 transition-all duration-500 shadow-sm">
              <Image
                src={getImageUrl(article.author_avatar)}
                alt={article.author_name}
                width={36}
                height={36}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-[10px] font-black text-foreground/80 group-hover/author:text-accent transition-colors">{article.author_name}</span>
              <span className="text-[8px] font-bold text-muted-foreground/40 uppercase tracking-widest leading-none">Senior Editor</span>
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
