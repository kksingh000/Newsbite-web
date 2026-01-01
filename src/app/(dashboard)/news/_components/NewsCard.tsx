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
      isBookmarked(article.id) ? 'Identity Removed' : 'Intelligence Bookmarked',
      {
        description: article.title,
        duration: 2500,
        className: "bg-background border-border rounded-xl font-bold"
      }
    );
  };

  const share = (platform: string) => {
    const url = `${window.location.origin}/news/${article.id}`;
    const text = article.title;
    let shareUrl = '';

    switch (platform) {
      case 'twitter': shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`; break;
      case 'facebook': shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`; break;
      case 'linkedin': shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`; break;
    }
    window.open(shareUrl, '_blank');
  };

  const bookmarked = isBookmarked(article.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative bg-card rounded-[2.5rem] luxury-shadow p-5 flex flex-col h-full transition-all duration-700",
        className
      )}
    >
      {/* Visual Header */}
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-zinc-900/5 mb-8">
        <OptimizedImage
          src={article.image_url}
          alt={article.title}
          className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Shadow Mask Layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* News Badge */}
        <div className="absolute top-8 left-8 z-20">
          <span className="px-5 py-2 text-[9px] font-black uppercase tracking-[0.2em] rounded-full bg-white/90 dark:bg-zinc-950/90 backdrop-blur-xl text-foreground border border-white/20 shadow-2xl">
            {article.category || 'Global News'}
          </span>
        </div>

      </div>

      {/* Narrative Shell */}
      <div className="flex flex-col flex-grow pt-2 px-2">
        <div className="flex items-center gap-4 mb-4 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-accent" />
            <span>{article.timeAgo || 'Live News'}</span>
          </div>
          {article.author && (
            <>
              <div className="w-1 h-1 rounded-full bg-border" />
              <div className="flex items-center gap-2">
                <User size={14} className="text-accent" />
                <span className="truncate max-w-[100px]">{article.author}</span>
              </div>
            </>
          )}
        </div>

        <Link href={`/news/${article.id}`} className="group/title">
          <h3 className={cn(
            "text-2xl lg:text-3xl font-serif font-black mb-4 line-clamp-2 leading-[1.1] tracking-tight group-hover/title:text-accent transition-colors duration-500",
            textSizeClasses[textSize as keyof typeof textSizeClasses]
          )}>
            {article.title}
          </h3>
        </Link>

        <p className={cn(
          "text-sm font-medium text-muted-foreground/80 mb-8 line-clamp-3 leading-relaxed flex-grow font-sans",
          textSizeClasses[textSize as keyof typeof textSizeClasses]
        )}>
          {article.content}
        </p>

        <div className="pt-6 flex justify-end">
          <Link
            href={`/news/${article.id}`}
            className="px-6 py-2.5 rounded-full bg-secondary text-secondary-foreground font-black text-[10px] uppercase tracking-widest hover:bg-accent hover:text-white transition-all duration-500 shadow-sm"
          >
            Read Full Report
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default NewsCard;
