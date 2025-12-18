'use client';

import Link from 'next/link';
import { BookmarkIcon, Share2, Clock, User, ArrowUpRight, MessageSquare, Twitter, Facebook, Linkedin } from 'lucide-react';
import { useTextSize } from '@/context/TextSizeContext';
import { useBookmarks } from '@/context/BookmarkContext';
import Image from 'next/image';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';
import { getImageUrl } from '@/lib/image-utils';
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
      isBookmarked(article.id) ? 'Removed from bookmarks' : 'Added to bookmarks',
      {
        description: article.title,
        duration: 2000,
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
  const imageSrc = getImageUrl(article.image_url) || '/placeholder.jpg';

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={cn(
        "group relative bg-card text-card-foreground rounded-[2rem] overflow-hidden border border-border/50 hover:border-accent/30 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500 flex flex-col h-full",
        className
      )}
    >
      {/* Image Section */}
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={imageSrc}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Category Badge Overlays */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full bg-background/80 backdrop-blur-md text-foreground border border-white/20 shadow-lg capitalize">
            {article.category || 'General'}
          </span>
        </div>

        {/* Action Buttons Overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <button
            onClick={handleBookmarkClick}
            className={cn(
              "p-2.5 rounded-xl shadow-xl backdrop-blur-md border border-white/20 transition-all",
              bookmarked ? "bg-accent text-accent-foreground" : "bg-background/80 text-foreground hover:bg-background"
            )}
          >
            <BookmarkIcon size={18} className={bookmarked ? "fill-current" : ""} />
          </button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="p-2.5 rounded-xl shadow-xl bg-background/80 backdrop-blur-md text-foreground border border-white/20 transition-all hover:bg-background">
                <Share2 size={18} />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="p-2 rounded-2xl border-border/50 shadow-2xl">
              <DropdownMenuItem onClick={() => share('twitter')} className="gap-3 font-bold rounded-xl cursor-pointer">
                <Twitter size={16} className="text-blue-400" /> Twitter
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => share('facebook')} className="gap-3 font-bold rounded-xl cursor-pointer">
                <Facebook size={16} className="text-blue-600" /> Facebook
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => share('linkedin')} className="gap-3 font-bold rounded-xl cursor-pointer">
                <Linkedin size={16} className="text-blue-700" /> LinkedIn
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="absolute bottom-4 right-4 translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
          <div className="bg-accent p-2.5 rounded-xl shadow-xl shadow-accent/30 text-accent-foreground">
            <ArrowUpRight size={20} />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 md:p-8 flex flex-col flex-grow">
        <div className="flex items-center gap-4 mb-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Clock size={12} className="text-accent" />
            <span>{article.timeAgo || 'Recently'}</span>
          </div>
          {article.author && (
            <div className="flex items-center gap-1.5">
              <User size={12} className="text-accent" />
              <span className="truncate max-w-[80px]">{article.author}</span>
            </div>
          )}
        </div>

        <Link href={`/news/${article.id}`} className="group/title">
          <h3 className={cn(
            "text-xl font-heading font-black mb-4 line-clamp-2 leading-[1.2] tracking-tighter group-hover/title:text-accent transition-colors duration-300",
            textSizeClasses[textSize as keyof typeof textSizeClasses]
          )}>
            {article.title}
          </h3>
        </Link>

        <p className={cn(
          "text-sm font-medium text-muted-foreground mb-8 line-clamp-3 leading-relaxed flex-grow",
          textSizeClasses[textSize as keyof typeof textSizeClasses]
        )}>
          {article.content}
        </p>

        <div className="pt-6 border-t border-border/50 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center text-accent">
              <MessageSquare size={14} />
            </div>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Open Comments</span>
          </div>
          <Link
            href={`/news/${article.id}`}
            className="text-[10px] font-black uppercase tracking-widest text-accent hover:underline decoration-2 underline-offset-4"
          >
            Read Fully
          </Link>
        </div>
      </div>
    </motion.article>
  );
};

export default NewsCard;