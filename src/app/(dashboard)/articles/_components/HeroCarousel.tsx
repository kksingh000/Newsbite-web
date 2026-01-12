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
        <div className="absolute inset-0 z-10 bg-[url('/noise.svg')] opacity-[0.03] pointer-events-none" />
        <div className="text-zinc-500 font-black uppercase tracking-[0.3em] flex flex-col items-center gap-6 text-[10px]">
          <div className="w-16 h-16 rounded-2xl border-2 border-accent border-t-transparent animate-spin shadow-[0_0_20px_rgba(var(--accent),0.3)]" />
          Loading Stories...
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
        ease: [0.16, 1, 0.3, 1] as const,
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      opacity: 0,
      scale: 0.95,
      filter: "blur(10px)",
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as const,
      }
    })
  };

  const currentArticle = articles[currentIndex];

  return (
    <div className="relative w-full h-[90vh] min-h-[700px] overflow-hidden rounded-sm group shadow-2xl bg-zinc-950" style={{ transform: 'translateZ(0)' }}>
      {/* Texture & Overlay Layers */}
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
              animate={{ scale: [1, 1.08] }}
              transition={{ duration: 10, ease: "linear" }}
              className="absolute inset-0"
            >
              <Image
                src={getImageUrl(currentArticle.image_url)}
                alt={currentArticle.title}
                fill
                priority
                sizes="100vw"
                className="object-cover brightness-[0.75] contrast-[1.1]"
              />
            </motion.div>

            {/* CONTENT LAYER */}
            <div className="absolute inset-0 z-20 flex flex-col justify-end p-8 md:p-20 lg:p-24">
              <div className="max-w-[1400px] mx-auto w-full">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="flex flex-wrap items-center gap-6 mb-10">
                    <div className="px-5 py-2 text-[10px] font-black uppercase tracking-[0.4em] rounded-sm bg-accent text-white shadow-lg shadow-accent/40 flex items-center gap-2">
                      Editorial Selection
                    </div>
                    <div className="h-4 w-[1px] bg-white/30 hidden md:block" />
                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-white/70 italic">
                      {currentArticle.category} Bureau
                    </span>
                  </div>

                  <h2 className="text-5xl md:text-8xl lg:text-9xl font-serif font-black text-white mb-10 leading-[0.9] tracking-tighter max-w-6xl drop-shadow-2xl">
                    {currentArticle.title}
                  </h2>

                  <p className="text-lg md:text-2xl font-medium text-zinc-400 mb-14 line-clamp-2 max-w-4xl leading-relaxed font-inter">
                    {currentArticle.subtitle}
                  </p>

                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-12">
                    <Button
                      asChild
                      className="bg-accent text-white hover:bg-white hover:text-zinc-950 rounded-sm px-12 py-9 h-auto text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl transition-all duration-500 group/btn border-none"
                    >
                      <Link href={`/articles/${currentArticle.id}`} className="flex items-center gap-4">
                        Read Report
                        <ArrowRight className="group-hover/btn:translate-x-2 transition-transform duration-500" size={18} />
                      </Link>
                    </Button>

                    <div className="flex items-center gap-6 group/author cursor-pointer border-l border-white/10 pl-8">
                      <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/20 shadow-2xl">
                        <Image
                          src={getImageUrl(currentArticle.author_avatar)}
                          alt={currentArticle.author_name}
                          fill
                          className="object-cover grayscale group-hover/author:grayscale-0 transition-all duration-700"
                          sizes="64px"
                        />
                      </div>
                      <div className="flex flex-col">
                        <p className="text-sm font-black text-white uppercase tracking-wider">{currentArticle.author_name}</p>
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-accent">Intelligence Lead</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* CONTROLS */}
      <div className="absolute right-8 md:right-16 bottom-12 md:bottom-20 flex items-center gap-8 z-30">
        <div className="flex flex-col items-end gap-3 pr-8 border-r border-white/10">
          <span className="text-[10px] font-black tracking-[0.4em] text-white/30 uppercase">Selection {currentIndex + 1} / {articles.length}</span>
          <div className="flex gap-2">
            {articles.map((_, i) => (
              <button
                key={i}
                onClick={() => goToSlide(i)}
                className={`h-[2px] transition-all duration-700 rounded-full ${i === currentIndex ? "bg-accent w-12" : "bg-white/10 w-6 hover:bg-white/30"}`}
              />
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevious}
            className="h-16 w-16 rounded-sm bg-white/5 backdrop-blur-2xl border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group/nav"
          >
            <ChevronLeft size={28} className="text-white group-hover/nav:-translate-x-1 transition-transform" />
          </Button>
          <button
            onClick={goToNext}
            className="h-16 w-16 rounded-sm bg-accent flex items-center justify-center shadow-2xl hover:bg-white transition-all group/nav"
          >
            <ChevronRight size={28} className="text-white group-hover/nav:translate-x-1 transition-transform group-hover:text-accent" />
          </button>
        </div>
      </div>

      {/* Viewport Vignette */}
      <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_300px_rgba(0,0,0,0.8)] z-20" />
    </div>
  );
};
