'use client';

import Link from 'next/link';
import { BookmarkIcon, Share2, Clock, User, ArrowUpRight, MessageSquare, Twitter, Facebook, Linkedin, Plus } from 'lucide-react';
import { useTextSize } from '@/context/TextSizeContext';
import { useBookmarks } from '@/context/BookmarkContext';
import { OptimizedImage } from '@/components/ui/optimized-image';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

interface News {
  id: string;
  title: string;
  content: string;
  summary?: string; // Added optional summary
  category: string | null;
  created_at: string;
  published_at: string | null;
  image_url: string | null;
  timeAgo?: string;
  author?: string;
  wordCount?: number;
}

interface NewsCardProps {
  article: News;
  className?: string;
}

const NewsCard: React.FC<NewsCardProps> = ({ article, className }) => {
  const { textSize } = useTextSize() as any;
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const textSizeClasses = {
    small: 'text-sm',
    medium: 'text-base',
    large: 'text-lg',
  };

  const handleBookmarkClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleBookmark(article.id);
    toast.success(
      isBookmarked(article.id) ? 'Removed from Bookmarks' : 'Story Bookmarked',
      {
        description: article.title,
        duration: 2500,
        className: "bg-background border-border rounded-xl font-bold"
      }
    );
  };

  // PRIORITIZE SUMMARY IF AVAILABLE
  const displayContent = article.summary || article.content;

  // Calculate reading time roughly
  const readingTime = Math.max(1, Math.ceil((displayContent || "").split(' ').length / 200));

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative bg-card rounded-sm border border-border/50 p-5 flex flex-col h-full transition-all duration-500 hover:shadow-2xl hover:shadow-black/5 dark:hover:shadow-white/5",
        className
      )}
    >
      {/* Visual Header */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-sm bg-zinc-900/5 mb-6">
        <OptimizedImage
          src={article.image_url}
          alt={article.title}
          className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Categories / Tags */}
        <div className="absolute top-4 left-4 z-20 flex flex-wrap gap-2">
          <span className="news-badge">
            {article.category || 'Global Dispatch'}
          </span>
        </div>

        {/* Status Indicator */}
        <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2">
          <div className="px-2 py-1 rounded-[2px] bg-white/90 backdrop-blur-sm text-[8px] font-black uppercase tracking-widest text-zinc-900 shadow-sm flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            Verified
          </div>
        </div>
      </div>

      {/* Narrative Shell */}
      <div className="flex flex-col flex-grow px-1">
        <div className="mono-meta flex items-center gap-3 mb-4 opacity-70">
          <div className="flex items-center gap-1.5">
            <Clock size={10} className="text-accent" />
            <span>{article.timeAgo || 'Live'}</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border/40" />
          <div className="flex items-center gap-1.5">
            <span>{readingTime} MIN READ</span>
          </div>
        </div>

        <Link href={`/news/${article.id}`} className="group/title">
          <h3 className={cn(
            "text-xl lg:text-2xl font-serif font-bold mb-3 line-clamp-2 leading-[1.25] tracking-tight group-hover/title:text-accent transition-colors duration-300",
            textSizeClasses[textSize as keyof typeof textSizeClasses]
          )}>
            {article.title}
          </h3>
        </Link>

        <p className={cn(
          "text-xs font-medium text-muted-foreground/80 mb-6 line-clamp-3 leading-[1.7] flex-grow font-sans",
          textSizeClasses[textSize as keyof typeof textSizeClasses]
        )}>
          {displayContent}
        </p>

        <div className="pt-5 border-t border-border/40 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <User size={12} />
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest text-muted-foreground truncate max-w-[80px]">
              {article.author || 'News Desk'}
            </span>
          </div>

          <Link
            href={`/news/${article.id}`}
            className="flex items-center gap-1.5 group/btn"
          >
            <span className="text-[9px] font-black uppercase tracking-widest text-accent group-hover/btn:underline underline-offset-4 decoration-2">Full Story</span>
            <ArrowUpRight size={12} className="text-accent group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};


export default NewsCard;
