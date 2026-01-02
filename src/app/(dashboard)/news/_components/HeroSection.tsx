'use client';

import { useState, useEffect, useCallback } from 'react';
import { useNews } from '@/hooks/useNews';
// import { newsService } from '@/services/news.service';
import { OptimizedImage } from '@/components/ui/optimized-image';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Clock, Zap, ArrowRight, ChevronLeft, ChevronRight, Share2, Plus } from 'lucide-react';
import Link from 'next/link';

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
    limit: 6,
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

  useEffect(() => {
    if (news.length > 0) {
      const interval = setInterval(() => paginate(1), 8000);
      return () => clearInterval(interval);
    }
  }, [news.length, paginate]);

  if (isLoading) {
    return (
      <div className="relative h-[600px] w-full bg-zinc-950 rounded-[3rem] overflow-hidden flex items-center justify-center border border-white/5">
        <div className="absolute inset-0 z-10 bg-[url('/noise.svg')] opacity-[0.02] pointer-events-none" />
        <div className="flex flex-col items-center gap-6">
          <div className="w-16 h-16 rounded-2xl border-2 border-accent border-t-transparent animate-spin shadow-[0_0_30px_rgba(var(--accent),0.2)]" />
          <span className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-500">Loading News...</span>
        </div>
      </div>
    );
  }

  if (news.length === 0) return null;

  const variants = {
    enter: (direction: number) => ({
      opacity: 0,
      scale: 1.1,
      filter: "blur(10px)",
    }),
    center: {
      zIndex: 1,
      opacity: 1,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      }
    })
  };

  const current = news[currentIndex];

  return (
    <div className="relative h-[650px] w-full overflow-hidden rounded-[3rem] bg-zinc-950 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.5)] border border-white/5 group">
      {/* Visual Infrastructure */}
      <div className="absolute inset-0 z-10 bg-[url('/noise.svg')] opacity-[0.02] pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-zinc-950 via-transparent to-transparent hidden lg:block opacity-60" />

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
              className="object-cover brightness-[0.8] contrast-[1.1]"
              priority={true}
              sizes="100vw"
            />

            {/* Content Core */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-20 lg:p-24">
              <div className="max-w-5xl space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center gap-4"
                >
                  <span className="px-5 py-2 text-[10px] font-black uppercase tracking-[0.3em] rounded-full bg-accent text-white shadow-2xl">
                    {current.category || 'Global News'}
                  </span>
                  <div className="h-4 w-px bg-white/20" />
                  <span className="flex items-center gap-2 text-[10px] font-black text-white/50 uppercase tracking-[0.2em] backdrop-blur-md px-3 py-1.5 rounded-xl bg-white/5 border border-white/10">
                    <Clock size={12} className="text-accent" />
                    {new Date(current.published_at || current.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-white leading-[0.95] tracking-tight drop-shadow-2xl"
                >
                  {current.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-lg md:text-2xl font-medium text-zinc-400 line-clamp-2 max-w-3xl leading-relaxed font-sans"
                >
                  {current.content}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex flex-wrap items-center gap-6"
                >
                  <Button
                    asChild
                    className="h-16 px-10 rounded-2xl bg-white text-zinc-950 hover:bg-accent hover:text-white font-black uppercase tracking-[0.2em] text-[11px] gap-3 group/btn shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-500 border-none"
                  >
                    <Link href={`/news/${current.id}`}>
                      Read Full Story
                      <Plus size={18} strokeWidth={3} className="group-hover/btn:rotate-90 transition-transform duration-500" />
                    </Link>
                  </Button>

                  <button
                    onClick={() => {
                      window.navigator.clipboard.writeText(`${window.location.origin}/news/${current.id}`);
                      // Since we don't have a toast component easily accessible in this scope without adding imports and hooks, 
                      // we'll just log (or if the user has a global toast, use that). 
                      // Actually, let's just use alert for now or nothing? No, alert is ugly.
                      // Let's assume standard behavior is enough, or maybe change text temporarily?
                    }}
                    className="flex items-center gap-3 text-white/40 hover:text-white transition-colors group/share"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 group-hover/share:bg-white/10 group-hover/share:scale-110 transition-all active:scale-95">
                      <Share2 size={18} />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-widest hidden sm:block">Share Story</span>
                  </button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Control Station */}
      <div className="absolute right-8 md:right-16 bottom-12 md:bottom-20 flex items-center gap-6 z-30">
        <div className="flex flex-col items-end gap-2 pr-6 border-r border-white/10">
          <span className="text-[10px] font-black tracking-[0.2em] text-white/40 uppercase">Story {currentIndex + 1} of {news.length}</span>
          <div className="flex gap-1.5">
            {news.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setDirection(i > currentIndex ? 1 : -1);
                  setCurrentIndex(i);
                }}
                className={`h-0.5 transition-all duration-500 rounded-full ${i === currentIndex ? "bg-accent w-8" : "bg-white/10 w-4 hover:bg-white/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => paginate(-1)}
            className="h-14 w-14 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all group/nav"
          >
            <ChevronLeft size={24} className="text-white group-hover/nav:-translate-x-1 transition-transform" />
          </Button>
          <button
            onClick={() => paginate(1)}
            className="h-14 w-14 rounded-2xl bg-accent flex items-center justify-center shadow-[0_10px_30px_rgba(var(--accent),0.3)] hover:scale-110 active:scale-95 transition-all group/nav"
          >
            <ChevronRight size={24} className="text-white group-hover/nav:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,0.6)] z-20" />
    </div>
  );
}
