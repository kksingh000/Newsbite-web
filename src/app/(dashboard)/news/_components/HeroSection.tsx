'use client';

import { useState, useEffect, useCallback } from 'react';
import { api } from '@/lib/api';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ArrowRight, Clock, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import { getImageUrl } from '@/lib/image-utils';

interface NewsItem {
  id: number;
  title: string;
  content: string;
  image_url: string;
  category: string | null;
  published_at: string | null;
  created_at: string;
  is_published: boolean;
}

export default function HeroSection() {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  const fetchNews = useCallback(async () => {
    try {
      const response = await api.get('/news');
      const json = response.data;
      const data = Array.isArray(json) ? json : (json.data || []);

      const publishedNews = data
        .filter((item: NewsItem) => item.is_published)
        .sort((a: NewsItem, b: NewsItem) =>
          new Date(b.published_at || b.created_at).getTime() -
          new Date(a.published_at || a.created_at).getTime()
        );
      setNews(publishedNews.slice(0, 5));
    } catch (error) {
      console.error('Error fetching news:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
  }, [fetchNews]);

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
      <div className="relative h-[500px] w-full bg-muted rounded-[2.5rem] overflow-hidden animate-pulse flex items-center justify-center">
        <Zap className="text-muted-foreground/20 animate-bounce" size={48} />
      </div>
    );
  }

  if (news.length === 0) return null;

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 1.1
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.7 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 }
      }
    })
  };

  const current = news[currentIndex];

  return (
    <div className="relative h-[500px] md:h-[600px] w-full overflow-hidden rounded-[2.5rem] group shadow-2xl border border-border/10 bg-neutral-950">
      <AnimatePresence initial={false} custom={direction}>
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
            <Image
              src={getImageUrl(current.image_url)}
              alt={current.title}
              fill
              className="object-cover opacity-60"
              priority
            />
            {/* Multi-layered Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-transparent to-transparent hidden lg:block" />

            {/* Content Container */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:p-20">
              <div className="max-w-4xl space-y-6">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-3"
                >
                  <span className="px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.2em] rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/20">
                    {current.category || 'World News'}
                  </span>
                  <span className="flex items-center gap-1.5 text-xs font-bold text-white/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 uppercase tracking-widest">
                    <Clock size={12} className="text-accent" />
                    {new Date(current.published_at || current.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                  </span>
                </motion.div>

                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-6xl lg:text-7xl font-heading font-black text-foreground leading-[1.05] tracking-tighter"
                >
                  {current.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl font-medium text-muted-foreground line-clamp-2 max-w-2xl leading-relaxed"
                >
                  {current.content}
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <Button
                    onClick={() => window.location.href = `/news/${current.id}`}
                    className="h-14 px-8 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs gap-3 group/btn shadow-xl shadow-primary/20"
                  >
                    Browse Story
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Button>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute right-8 bottom-8 md:right-16 md:bottom-16 flex gap-4 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={() => paginate(-1)}
          className="h-14 w-14 rounded-2xl bg-background/50 backdrop-blur-xl border-border/50 hover:bg-background hover:scale-110 active:scale-95 transition-all shadow-xl"
        >
          <ChevronLeft size={24} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={() => paginate(1)}
          className="h-14 w-14 rounded-2xl bg-background/50 backdrop-blur-xl border-border/50 hover:bg-background hover:scale-110 active:scale-95 transition-all shadow-xl"
        >
          <ChevronRight size={24} />
        </Button>
      </div>

      {/* Modern Indicators */}
      <div className="absolute left-1/2 -translate-x-1/2 md:left-16 md:translate-x-0 bottom-8 flex gap-2.5 z-10 px-4 py-2 bg-background/20 backdrop-blur-md rounded-full border border-white/5">
        {news.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className={`h-1.5 transition-all duration-300 rounded-full ${index === currentIndex
              ? "bg-accent w-10 shadow-lg shadow-accent/40"
              : "bg-white/40 w-4 hover:bg-white/60"
              }`}
          />
        ))}
      </div>
    </div>
  );
}