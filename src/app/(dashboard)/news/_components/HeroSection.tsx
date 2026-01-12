'use client';

import { useState, useEffect, useCallback } from 'react';
import { useNews } from '@/hooks/useNews';
import { OptimizedImage } from '@/components/ui/optimized-image';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock, Share2, Plus, ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { toast } from 'sonner';

interface NewsItem {
  id: string;
  title: string;
  content: string;
  image_url: string | null | undefined;
  category: string | null;
  published_at: string | null;
  created_at: string;
  is_published: boolean;
}

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const { news: rawNews = [], isLoading } = useNews({
    limit: 5,
    sort: 'published_at',
    order: 'desc'
  });

  const news = rawNews.filter((item) => item.is_published).map(item => ({
    ...item,
    image_url: item.image_url || '/placeholder.jpg',
    category: typeof item.category === 'object' ? (item.category?.name || null) : (item.category || null)
  }));

  const paginate = useCallback((newDirection: number) => {
    setDirection(newDirection);
    setCurrentIndex((prev) => (prev + newDirection + (news.length === 0 ? 1 : news.length)) % (news.length === 0 ? 1 : news.length));
  }, [news.length]);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const url = `${window.location.origin}/news/${current.id}`;

    if (navigator.share) {
      try {
        await navigator.share({
          title: current.title,
          text: current.content.substring(0, 100) + '...',
          url: url,
        });
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          toast.error('Could not share dispatch');
        }
      }
    } else {
      try {
        await navigator.clipboard.writeText(url);
        toast.success('Link copied to clipboard', {
          description: 'Share it with your network.',
          className: "bg-background border-border rounded-xl font-bold"
        });
      } catch (err) {
        toast.error('Failed to copy link');
      }
    }
  };

  useEffect(() => {
    if (news.length > 0) {
      const interval = setInterval(() => paginate(1), 10000);
      return () => clearInterval(interval);
    }
  }, [news.length, paginate]);

  if (isLoading) {
    return (
      <div className="relative h-[600px] w-full bg-zinc-950 rounded-[2rem] overflow-hidden flex items-center justify-center border border-white/5">
        <div className="absolute inset-0 z-10 bg-[url('/noise.svg')] opacity-[0.02] pointer-events-none" />
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-full border-2 border-accent border-t-transparent animate-spin shadow-[0_0_20px_rgba(var(--accent),0.2)]" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Loading Stories...</span>
        </div>
      </div>
    );
  }

  if (news.length === 0) return null;

  const current = news[currentIndex];

  const variants: Variants = {
    enter: (direction: number) => ({
      opacity: 0,
      scale: 1.05,
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      opacity: 0,
      scale: 0.98,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      }
    })
  };

  return (
    <div className="relative h-[450px] md:h-[550px] lg:h-[600px] w-full overflow-hidden rounded-[2.5rem] bg-zinc-950 shadow-2xl border border-white/10 group">
      {/* Background Image & Overlays */}
      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={variants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <div className="relative h-full w-full">
            <OptimizedImage
              src={current.image_url}
              alt={current.title}
              fill
              className="object-cover brightness-50 contrast-[1.1] transition-transform duration-[10s] ease-linear group-hover:scale-110"
              priority={true}
            />
            {/* Dark Gradients for Text Legibility */}
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent z-10" />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/20 to-transparent z-10 opacity-70" />
          </div>

          {/* Content Layer */}
          <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-16 lg:p-24">
            <div className="max-w-4xl space-y-6 md:space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4"
              >
                <span className="px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-sm bg-accent text-white shadow-lg">
                  {current.category || 'Global News'}
                </span>
                <div className="h-4 w-[1px] bg-white/20" />
                <span className="flex items-center gap-2 text-[10px] font-bold text-white/50 uppercase tracking-widest">
                  <Clock size={12} className="text-accent" />
                  {new Date(current.published_at || current.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-black text-white leading-[1.1] tracking-tight drop-shadow-xl text-balance">
                  {current.title}
                </h1>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-base md:text-xl text-zinc-300 line-clamp-2 max-w-2xl leading-relaxed font-sans opacity-90"
              >
                {current.content}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex items-center gap-6 pt-2"
              >
                <Button
                  asChild
                  className="h-14 px-8 rounded-sm bg-accent text-white hover:bg-white hover:text-black font-black uppercase tracking-widest text-[11px] gap-3 transition-all duration-300 border-none shadow-xl group/btn"
                >
                  <Link href={`/news/${current.id}`}>
                    Full Report
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>

                <button
                  onClick={handleShare}
                  className="flex items-center gap-3 text-white/50 hover:text-white transition-all group/share"
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-sm bg-white/5 flex items-center justify-center border border-white/10 group-hover/share:bg-white/10 group-hover/share:scale-105 transition-all">
                    <Share2 size={18} />
                  </div>
                  <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">Share Dispatch</span>
                </button>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute right-8 md:right-16 bottom-12 md:bottom-20 flex flex-col items-end gap-6 z-30">
        <div className="flex gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => paginate(-1)}
            className="h-14 w-14 rounded-sm bg-black/20 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all group/nav"
          >
            <ChevronLeft size={24} className="text-white" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => paginate(1)}
            className="h-14 w-14 rounded-sm bg-black/20 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all group/nav"
          >
            <ChevronRight size={24} className="text-white" />
          </Button>
        </div>

        <div className="flex gap-2 items-center">
          <span className="text-[10px] font-black tracking-[0.2em] text-white/40 uppercase mr-2">
            {currentIndex + 1} / {news.length}
          </span>
          <div className="flex gap-1.5">
            {news.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1);
                  setCurrentIndex(i);
                }}
                className={`h-[2px] transition-all duration-700 rounded-full ${i === currentIndex ? "bg-accent w-10" : "bg-white/10 w-4 hover:bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.6)] z-20" />
    </div>
  );
}
