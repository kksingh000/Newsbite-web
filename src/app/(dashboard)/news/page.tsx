'use client';
import { Suspense, useState } from 'react';
import HeroSection from './_components/HeroSection';
import SearchBar from './_components/SearchBar';
import CategoryFilter from './_components/CategoryFilter';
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
  const [filters, setFilters] = useState({
    date: undefined as Date | undefined,
    category: 'All',
  });

  const handleFilterChange = (newFilters: { date: Date | undefined; category: string }) => {
    setFilters(newFilters);
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-[1440px]">
        <HeroSection />

        {/* Intelligence Stream Header Separator */}
        <div className="flex items-center gap-6 mb-12 mt-20 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-border/40"></div>
          <h2 className="text-[11px] font-black uppercase tracking-[0.5em] text-primary/60 whitespace-nowrap">National News Intelligence Stream</h2>
          <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-border/40"></div>
        </div>

        {/* Command Center: Search and Filters */}
        <div className="mb-16 flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both">
          <div className="w-full lg:w-1/2">
            <Suspense fallback={<div className="w-full h-14 bg-muted/20 animate-pulse rounded-2xl"></div>}>
              <SearchBar />
            </Suspense>
          </div>
          <div className="flex items-center">
            <CategoryFilter onFilterChange={handleFilterChange} />
          </div>
        </div>

        {/* Intelligence Feed Grid */}
        <div className="relative">
          <Suspense
            fallback={
              <div className="flex flex-col items-center justify-center h-96 space-y-6">
                <div className="w-12 h-12 rounded-full border-4 border-primary/20 border-t-primary animate-spin"></div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-muted-foreground animate-pulse">Synchronizing Data Feed...</span>
              </div>
            }
          >
            <NewsFeed filters={filters} />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
