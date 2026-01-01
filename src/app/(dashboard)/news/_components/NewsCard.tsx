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

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative bg-card rounded-[2.5rem] luxury-shadow p-6 flex flex-col h-full transition-all duration-700 hover:-translate-y-2",
        className
      )}
    >
      {/* Visual Header */}
      <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] bg-zinc-900/5 mb-8">
        <OptimizedImage
          src={article.image_url}
          alt={article.title}
          className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Shadow Mask Layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

        {/* News Badge */}
        <div className="absolute top-6 left-6 z-20">
          <span className="px-4 py-2 text-[8px] font-black uppercase tracking-[0.25em] rounded-full bg-background/90 backdrop-blur-xl text-foreground border border-white/10 shadow-2xl">
            {article.category || 'Global News'}
          </span>
        </div>

        {/* Status Indicator (Floating) */}
        <div className="absolute bottom-6 left-6 z-20 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
          <div className="px-3 py-1.5 rounded-lg bg-accent text-white text-[8px] font-black uppercase tracking-widest shadow-xl">
            Verified
          </div>
        </div>
      </div>

      {/* Narrative Shell */}
      <div className="flex flex-col flex-grow px-2">
        <div className="mono-meta flex items-center gap-4 mb-6">
          <div className="flex items-center gap-2">
            <Clock size={12} className="text-accent" />
            <span>{article.timeAgo || 'Live News'}</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border/40" />
          <div className="flex items-center gap-2">
            <User size={12} />
            <span className="truncate max-w-[120px]">{article.author || 'NewsBite Editor'}</span>
          </div>
        </div>

        <Link href={`/news/${article.id}`} className="group/title">
          <h3 className={cn(
            "text-2xl lg:text-3xl font-serif font-black mb-4 line-clamp-2 leading-[1.15] tracking-tight group-hover/title:text-accent transition-colors duration-500",
            textSizeClasses[textSize as keyof typeof textSizeClasses]
          )}>
            {article.title}
          </h3>
        </Link>

        <p className={cn(
          "text-sm font-medium text-muted-foreground/70 mb-8 line-clamp-3 leading-[1.8] flex-grow font-sans",
          textSizeClasses[textSize as keyof typeof textSizeClasses]
        )}>
          {article.content}
        </p>

        <div className="pt-6 border-t border-border/40 flex items-center justify-between">
          <span className="mono-meta text-[8px]">News Story</span>
          <Link
            href={`/news/${article.id}`}
            className="flex items-center gap-2 group/btn"
          >
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground group-hover/btn:text-accent transition-colors">Read Story</span>
            <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground group-hover/btn:bg-accent group-hover/btn:text-white transition-all duration-500">
              <ArrowUpRight size={14} />
            </div>
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default NewsCard;
