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
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <HeroSection />

        {/* Search and Filters Section */}
        <div className="mb-12 mt-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="w-full md:w-1/2">
            <Suspense fallback={
              <div className="w-full h-10 bg-muted animate-pulse rounded-lg"></div>
            }>
              <SearchBar />
            </Suspense>
          </div>
          <div className="flex flex-col md:flex-row gap-4 md:items-center">
            <CategoryFilter onFilterChange={handleFilterChange} />
          </div>
        </div>

        {/* News Feed */}
        <Suspense
          fallback={
            <div className="container mx-auto px-4 py-8 max-w-5xl flex items-center justify-center h-64">
              <div className="flex flex-col items-center space-y-4">
                <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
                <span className="text-muted-foreground font-medium">Loading top stories...</span>
              </div>
            </div>
          }
        >
          <NewsFeed filters={filters} />
        </Suspense>
      </div>
    </div>
  );
}