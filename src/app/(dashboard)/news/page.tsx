'use client';
import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import HeroSection from './_components/HeroSection';
import { GlobalSearchBar } from '@/components/dashboard/GlobalSearchBar';
import CategoryFilter from './_components/CategoryFilter';
import { LayoutSection } from "@/components/LayoutSection";
import dynamic from 'next/dynamic';

const NewsFeed = dynamic(() => import('./_components/NewsFeed'), {
  loading: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div key={i} className="h-[450px] rounded-[2rem] bg-muted/50 animate-pulse border border-border/50" />
      ))}
    </div>
  ),
  ssr: false // Client side data fetching anyway
});



export default function NewsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');

  const [filters, setFilters] = useState({
    date: undefined as Date | undefined,
    category: initialCategory || 'All',
  });

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      setFilters(prev => ({ ...prev, category: categoryParam }));
    }
  }, [searchParams]);

  const handleFilterChange = (newFilters: { date: Date | undefined; category: string }) => {
    setFilters(newFilters);
  };

  return (
    <main className="min-h-screen bg-background pb-32 overflow-x-hidden">
      {/* Hero Section */}
      <LayoutSection className="pt-32 md:pt-40 pb-12">
        <HeroSection />
      </LayoutSection>

      {/* News Shorts Injection */}


      <LayoutSection className="pt-0 pb-32">
        {/* Search and Filters */}
        <div className="mb-20 flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both relative z-40">
          <div className="space-y-6 lg:w-1/2">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[2px] bg-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-primary flex items-center gap-2">
                Live Feed
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tighter leading-none text-foreground">
              National <span className="text-zinc-400 italic">Bureau</span>
            </h1>
            <div className="w-full max-w-xl">
              <Suspense fallback={<div className="w-full h-14 bg-muted/20 animate-pulse rounded-2xl"></div>}>
                <GlobalSearchBar
                  mode="news"
                  placeholder="SEARCH GLOBAL NEWS..."
                />
              </Suspense>
            </div>
          </div>

          <div className="flex items-center">
            <CategoryFilter filters={filters} onFilterChange={handleFilterChange} />
          </div>
        </div>

        {/* News Feed Grid */}
        <div className="relative">
          <Suspense
            fallback={
              <div className="flex flex-col items-center justify-center h-96 space-y-6">
                <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground animate-pulse">Loading News...</span>
              </div>
            }
          >
            <NewsFeed filters={filters} />
          </Suspense>
        </div>
      </LayoutSection>
    </main>
  );
}
