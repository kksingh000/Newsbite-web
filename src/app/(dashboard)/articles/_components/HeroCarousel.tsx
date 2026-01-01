"use client";

import { useState, useEffect, useCallback } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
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
      const interval = setInterval(goToNext, 6000);
      return () => clearInterval(interval);
    }
  }, [articles.length, goToNext]);

  if (articles.length === 0) {
    return (
      <div className="w-full h-[60vh] flex items-center justify-center bg-muted rounded-3xl overflow-hidden border border-border/50">
        <div className="text-muted-foreground font-semibold flex flex-col items-center gap-2">
          <div className="w-12 h-12 rounded-full border-2 border-dashed border-muted-foreground/30 animate-spin" />
          Preparing latest stories...
        </div>
      </div>
    );
  }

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
        opacity: { duration: 0.4 },
        scale: { duration: 0.6 }
      }
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 }
      }
    })
  };

  const currentArticle = articles[currentIndex];

  return (
    <div className="relative w-full h-[75vh] min-h-[500px] overflow-hidden rounded-3xl group shadow-2xl">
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
              src={getImageUrl(currentArticle.image_url)}
              alt={currentArticle.title}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            {/* Multi-layered gradient for better contrast */}
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-background/60 via-transparent to-transparent hidden lg:block" />

            <div className="absolute bottom-0 left-0 p-8 md:p-16 lg:p-20 w-full lg:w-3/4">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/30">
                    {currentArticle.category}
                  </span>
                  <span className="text-sm font-semibold text-white/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                    {currentArticle.read_time} read
                  </span>
                </div>

                <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-black text-foreground mb-6 leading-[1.1] tracking-tighter">
                  {currentArticle.title}
                </h2>

                <p className="text-lg md:text-xl font-medium text-muted-foreground mb-10 line-clamp-2 max-w-2xl leading-relaxed">
                  {currentArticle.subtitle}
                </p>

                <div className="flex items-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-2xl px-8 py-7 text-lg font-bold shadow-xl shadow-primary/20 group/btn transition-all hover:scale-105 active:scale-95"
                  >
                    <Link href={`/articles/${currentArticle.id}`} className="flex items-center gap-2">
                      Read Full Story
                      <ArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </Button>

                  <div className="hidden sm:flex items-center gap-4 pl-6 border-l border-border/50">
                    <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-background shadow-lg">
                      <Image
                        src={getImageUrl(currentArticle.author_avatar)}
                        alt={currentArticle.author_name}
                        width={48}
                        height={48}
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-foreground">{currentArticle.author_name}</p>
                      <p className="text-xs text-muted-foreground font-medium">Verified Journalist</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation - Better visibility & hover states */}
      <div className="absolute right-8 bottom-8 lg:bottom-20 flex gap-3 z-10">
        <Button
          variant="outline"
          size="icon"
          onClick={goToPrevious}
          className="h-14 w-14 rounded-2xl bg-background/50 backdrop-blur-xl border-border/50 hover:bg-background hover:scale-110 active:scale-90 transition-all shadow-xl"
        >
          <ChevronLeft size={24} />
        </Button>
        <Button
          variant="outline"
          size="icon"
          onClick={goToNext}
          className="h-14 w-14 rounded-2xl bg-background/50 backdrop-blur-xl border-border/50 hover:bg-background hover:scale-110 active:scale-90 transition-all shadow-xl"
        >
          <ChevronRight size={24} />
        </Button>
      </div>

      {/* Modern Indicators */}
      <div className="absolute left-1/2 -translate-x-1/2 lg:left-auto lg:translate-x-0 lg:right-auto lg:left-20 bottom-4 lg:bottom-8 flex gap-2 z-10 px-4 py-2 bg-background/20 backdrop-blur-md rounded-full border border-white/10">
        {articles.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-1.5 transition-all duration-300 rounded-full ${index === currentIndex
              ? "bg-accent w-10 shadow-lg shadow-accent/40"
              : "bg-white/40 w-4 hover:bg-white/60"
              }`}
            aria-label={`Story ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
