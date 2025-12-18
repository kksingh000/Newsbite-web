"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import { Article } from "@/types/article";
import { motion } from "framer-motion";

interface ArticleCardProps {
  article: Article;
  className?: string;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article, className = "" }) => {
  const [imgSrc, setImgSrc] = useState(article.image_url || '/placeholder.jpg');

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`group relative bg-card text-card-foreground rounded-3xl overflow-hidden border border-border/50 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500 flex flex-col h-full ${className}`}
    >
      {/* Image Container */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Link href={`/articles/${article.id}`} className="block h-full">
          <Image
            src={imgSrc}
            alt={article.title}
            fill
            onError={() => setImgSrc('/placeholder.jpg')}
            className="object-cover transition-transform duration-700 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
        </Link>

        {/* Category Tag Overlay */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full bg-background/80 backdrop-blur-md text-foreground border border-white/20 shadow-lg">
            {article.category}
          </span>
        </div>

        {/* Action Button Overlay */}
        <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="bg-accent p-2 rounded-xl shadow-xl shadow-accent/30 text-accent-foreground">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex items-center gap-4 mb-4 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-accent" />
            <span suppressHydrationWarning>
              {new Date(article.date).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric'
              })}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-accent" />
            <span>{article.read_time}</span>
          </div>
        </div>

        <Link href={`/articles/${article.id}`} className="group/title">
          <h3 className="text-xl lg:text-2xl font-heading font-black mb-3 line-clamp-2 leading-tight group-hover/title:text-accent transition-colors duration-300">
            {article.title}
          </h3>
        </Link>

        <p className="text-sm font-medium text-muted-foreground mb-6 line-clamp-2 leading-relaxed flex-grow">
          {article.subtitle}
        </p>

        {/* Footer info */}
        <div className="pt-6 mt-auto border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full overflow-hidden border border-border bg-muted">
              <Image
                src={article.author_avatar}
                alt={article.author_name}
                width={32}
                height={32}
                className="object-cover"
              />
            </div>
            <span className="text-xs font-bold text-foreground/80">{article.author_name}</span>
          </div>

          <Link
            href={`/articles/${article.id}`}
            className="text-xs font-black uppercase tracking-widest text-accent hover:text-accent/80 transition-colors"
          >
            Read Story
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default ArticleCard;
