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
        "group relative bg-card border-none flex flex-col h-full transition-all duration-700",
        className
      )}
    >
      {/* Cinematic Visual Shell */}
      <div className="relative aspect-[1.1] overflow-hidden rounded-[2.5rem] luxury-shadow mb-6">
        <OptimizedImage
          src={article.image_url}
          alt={article.title}
          className="object-cover transition-transform duration-[2s] ease-out group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />

        {/* Shadow Mask Layer */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {/* Intelligence Overlays */}
        <div className="absolute top-6 left-6 z-20">
          <span className="px-4 py-2 text-[9px] font-black uppercase tracking-[0.3em] rounded-full bg-accent text-white shadow-2xl">
            {article.category || 'Global Intel'}
          </span>
        </div>

        <div className="absolute top-6 right-6 flex flex-col gap-2 z-20 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          <button
            onClick={handleBookmarkClick}
            className={cn(
              "w-11 h-11 rounded-2xl flex items-center justify-center transition-all shadow-2xl backdrop-blur-3xl border border-white/20",
              bookmarked ? "bg-accent text-white" : "bg-zinc-950/60 text-white hover:bg-zinc-950"
            )}
          >
            <BookmarkIcon size={18} className={bookmarked ? "fill-current" : ""} />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-11 h-11 rounded-2xl bg-zinc-950/60 text-white flex items-center justify-center transition-all shadow-2xl backdrop-blur-3xl border border-white/20 hover:bg-zinc-950">
                <Share2 size={18} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="p-2 rounded-2xl glass-card border-white/10 shadow-2xl">
              <DropdownMenuItem onClick={() => share('twitter')} className="gap-3 font-bold text-xs rounded-xl cursor-pointer">
                <Twitter size={14} className="text-blue-400" /> Twitter
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => share('facebook')} className="gap-3 font-bold text-xs rounded-xl cursor-pointer">
                <Facebook size={14} className="text-blue-600" /> Facebook
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => share('linkedin')} className="gap-3 font-bold text-xs rounded-xl cursor-pointer">
                <Linkedin size={14} className="text-blue-700" /> LinkedIn
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Read Trigger */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 scale-90 group-hover:scale-100 z-20">
          <Link href={`/news/${article.id}`} className="w-16 h-16 bg-white text-zinc-950 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all">
            <Plus size={28} strokeWidth={2.5} />
          </Link>
        </div>
      </div>

      {/* Narrative Shell */}
      <div className="flex flex-col flex-grow px-2">
        <div className="flex items-center gap-4 mb-4 text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
          <div className="flex items-center gap-2">
            <Clock size={14} className="text-accent" />
            <span>{article.timeAgo || 'Live Intelligence'}</span>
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

        <div className="pt-6 border-t border-border/40 flex items-center justify-between">
          <div className="flex items-center gap-3 group/comm cursor-pointer">
            <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-muted-foreground transition-all duration-500 group-hover/comm:bg-accent/10 group-hover/comm:text-accent">
              <MessageSquare size={16} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-hover/comm:text-accent transition-colors">Dispatch Feedback</span>
          </div>

          <Link
            href={`/news/${article.id}`}
            className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-secondary-foreground hover:bg-accent hover:text-white transition-all duration-500 shadow-sm"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default NewsCard;
