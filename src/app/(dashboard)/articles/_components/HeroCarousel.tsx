"use client";

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Zap, Clock, User as UserIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Article } from "@/types/article";
import { getImageUrl } from "@/lib/image-utils";

interface HeroCarouselProps {
  articles: Article[] | undefined;
}

export const HeroCarousel = ({ articles = [] }: HeroCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const goToNext = useCallback(() => {
    if (articles.length > 0) {
      setDirection(1);
      setCurrentIndex((prevIndex) => (prevIndex + 1) % articles.length);
    }
  }, [articles.length]);

  const goToPrevious = useCallback(() => {
    if (articles.length > 0) {
      setDirection(-1);
      setCurrentIndex((prevIndex) => (prevIndex - 1 + articles.length) % articles.length);
    }
  }, [articles.length]);

  const goToSlide = (index: number) => {
    if (articles.length > 0 && index < articles.length) {
      setDirection(index > currentIndex ? 1 : -1);
      setCurrentIndex(index);
    }
  };

  useEffect(() => {
    if (articles.length > 0) {
      const interval = setInterval(goToNext, 8000); // Slower for premium feel
      return () => clearInterval(interval);
    }
  }, [articles.length, goToNext]);

  if (articles.length === 0) {
    return (
      <div className="w-full h-[70vh] flex items-center justify-center bg-zinc-950 rounded-[2.5rem] overflow-hidden border border-white/5 shadow-2xl relative">
        <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.03] pointer-events-none" />
        <div className="text-zinc-500 font-black uppercase tracking-[0.3em] flex flex-col items-center gap-6 text-[10px]">
          <div className="w-16 h-16 rounded-2xl border-2 border-accent border-t-transparent animate-spin shadow-[0_0_20px_rgba(var(--accent),0.3)]" />
          Synchronizing Stories
        </div>
      </div>
    );
  }

  const slideVariants = {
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

  const currentArticle = articles[currentIndex];

  return (
    <div className="relative w-full h-[85vh] min-h-[650px] overflow-hidden rounded-[3rem] group shadow-[0_40px_100px_-20px_rgba(0,0,0,0.4)] bg-zinc-950" style={{ transform: 'translateZ(0)' }}>
      {/* Texture & Overlay Layers */}
      <div className="absolute inset-0 z-10 bg-[url('/noise.png')] opacity-[0.02] pointer-events-none" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent opacity-90" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-zinc-950 via-transparent to-transparent opacity-60 hidden lg:block" />

      <AnimatePresence initial={false} custom={direction} mode="wait">
        <motion.div
          key={currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          className="absolute inset-0"
        >
          <div className="relative h-full w-full overflow-hidden">
            <motion.div
              animate={{ scale: [1, 1.05] }}
              transition={{ duration: 8, ease: "linear" }}
              className="absolute inset-0"
            >
              <Image
                src={getImageUrl(currentArticle.image_url)}
                alt={currentArticle.title}
                fill
                priority
                sizes="100vw"
                className="object-cover brightness-[0.85] contrast-[1.1]"
              />
            </motion.div>

            {/* CONTENT LAYER */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-20 lg:p-24">
              <div className="max-w-[1400px] mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-4 mb-8">
                    <div className="px-5 py-2 text-[10px] font-black uppercase tracking-[0.3em] rounded-full bg-accent text-white shadow-[0_10px_30px_rgba(var(--accent),0.4)] flex items-center gap-2">
                      <Zap size={10} fill="currentColor" />
                      Trending Now
                    </div>
                    <div className="h-4 w-px bg-white/20" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/50">
                      {currentArticle.category}
                    </span>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 text-[10px] font-bold text-white/70">
                      <Clock size={12} className="text-accent" />
                      {currentArticle.read_time} read
                    </div>
                  </div>

                  <h2 className="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-white mb-8 leading-[0.95] tracking-tight max-w-5xl drop-shadow-2xl">
                    {currentArticle.title}
                  </h2>

                  <p className="text-lg md:text-2xl font-medium text-zinc-400 mb-12 line-clamp-2 max-w-3xl leading-relaxed font-sans">
                    {currentArticle.subtitle}
                  </p>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8">
                    <Button
                      asChild
                      className="bg-white text-zinc-950 hover:bg-accent hover:text-white rounded-2xl px-10 py-8 text-xs font-black uppercase tracking-[0.2em] shadow-2xl transition-all duration-500 hover:scale-105 active:scale-95 group/btn border-none"
                    >
                      <Link href={`/articles/${currentArticle.id}`} className="flex items-center gap-3">
                        Read Investigation
                        <ArrowRight className="group-hover/btn:translate-x-2 transition-transform duration-500" />
                      </Link>
                    </Button>

                    <div className="flex items-center gap-5 group/author cursor-pointer">
                      <div className="relative">
                        <div className="absolute -inset-1 bg-accent/20 rounded-full blur group-hover/author:opacity-100 transition-opacity opacity-0" />
                        <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white/10 shadow-2xl relative">
                          <Image
                            src={getImageUrl(currentArticle.author_avatar)}
                            alt={currentArticle.author_name}
                            width={56}
                            height={56}
                            className="object-cover group-hover/author:scale-110 transition-transform duration-700"
                          />
                        </div>
                      </div>
                      <div className="flex flex-col">
                        <p className="text-sm font-black text-white group-hover/author:text-accent transition-colors">{currentArticle.author_name}</p>
                        <p className="text-[9px] font-black uppercase tracking-widest text-white/30">Staff Reporter</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* CONTROLS: THE COMMAND STATION */}
      <div className="absolute right-8 md:right-16 bottom-12 md:bottom-20 flex items-center gap-6 z-30">
        <div className="flex flex-col items-end gap-2 pr-6 border-r border-white/10">
          <span className="text-[10px] font-black tracking-[0.2em] text-white/40 uppercase">Article {currentIndex + 1} of {articles.length}</span>
          <div className="flex gap-1.5">
            {articles.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-0.5 transition-all duration-500 rounded-full ${i === currentIndex ? "bg-accent w-8" : "bg-white/10 w-4 hover:bg-white/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevious}
            className="h-14 w-14 rounded-2xl bg-white/5 backdrop-blur-2xl border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all group/nav"
          >
            <ChevronLeft size={24} className="text-white group-hover/nav:-translate-x-1 transition-transform" />
          </Button>
          <button
            onClick={goToNext}
            className="h-14 w-14 rounded-2xl bg-accent flex items-center justify-center shadow-[0_10px_30px_rgba(var(--accent),0.3)] hover:scale-110 active:scale-95 transition-all group/nav"
          >
            <ChevronRight size={24} className="text-white group-hover/nav:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* Viewport Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_200px_rgba(0,0,0,0.6)] z-20" />
    </div>
  );
};
