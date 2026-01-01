'use client';

import { useState, useEffect, useRef } from 'react';
import { api } from '@/lib/api';
import { Search, X } from 'lucide-react';

import { Button } from '@/components/ui/button';

import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { useDebounce } from '@/hooks/useDebounce';

interface SearchResult {
  id: string;
  title: string;
  content: string;
  category: string | null;
  published_at: string | null;
  created_at: string;
  image_url: string | null;
}

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const searchNews = async () => {
      if (!debouncedQuery.trim()) {
        setResults([]);
        return;
      }

      setIsLoading(true);
      try {
        const response = await api.get(`/news/search?q=${encodeURIComponent(debouncedQuery)}`);
        const data = response.data;
        setResults(data);
      } catch (error) {
        console.error('Search error:', error);
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    };

    searchNews();
  }, [debouncedQuery]);

  const highlightText = (text: string, query: string) => {
    if (!query.trim()) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.split(regex).map((part, i) =>
      regex.test(part) ?
        <span key={i} className="bg-yellow-200 dark:bg-yellow-800">{part}</span> :
        part
    );
  };

  const handleResultClick = (result: SearchResult) => {
    setQuery('');
    setShowResults(false);
    router.push(`/news/${result.id}`);
  };

  return (
    <div className="relative w-full" ref={searchRef}>
      <div className="group relative">
        <div className="absolute inset-0 bg-primary/5 rounded-2xl blur-xl group-focus-within:bg-primary/10 transition-all duration-500" />
        <div className="relative">
          <Input
            type="text"
            placeholder="ACCESS GLOBAL INTELLIGENCE..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setShowResults(true);
            }}
            className="w-full h-14 pl-14 pr-12 rounded-2xl border-border/40 bg-background/50 backdrop-blur-md focus:ring-2 focus:ring-primary/20 focus:border-primary/30 transition-all font-mono text-sm tracking-widest uppercase"
          />
          <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-primary/40 h-5 w-5 group-focus-within:text-primary transition-colors" />
          {query && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 h-8 w-8 hover:bg-primary/5 rounded-xl"
              onClick={() => setQuery('')}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Intelligence Results Terminal */}
      {showResults && (query.trim() || isLoading) && (
        <div className="absolute z-50 w-full mt-4 glass-morphism rounded-[2rem] overflow-hidden luxury-shadow animate-in fade-in slide-in-from-top-4 duration-500">
          {isLoading ? (
            <div className="p-12 text-center">
              <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">Interpolating Data...</span>
            </div>
          ) : results.length > 0 ? (
            <div className="py-4">
              <div className="px-6 py-2 mb-2">
                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary/60">Results Found: {results.length}</span>
              </div>
              {results.map((result) => (
                <div
                  key={result.id}
                  onClick={() => handleResultClick(result)}
                  className="px-6 py-4 hover:bg-primary/5 cursor-pointer transition-all border-b border-border/10 last:border-none group/item"
                >
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <h3 className="font-serif font-bold text-lg text-foreground group-hover/item:text-primary transition-colors leading-tight">
                      {highlightText(result.title, query)}
                    </h3>
                    {result.category && (
                      <span className="shrink-0 px-2 py-1 text-[9px] font-black uppercase tracking-widest rounded-md bg-primary/10 text-primary border border-primary/20">
                        {result.category}
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed font-inter">
                    {highlightText(result.content, query)}
                  </p>
                  <div className="flex items-center gap-3 mt-3 opacity-0 group-hover/item:opacity-100 transition-opacity">
                    <span className="text-[9px] font-mono text-primary uppercase tracking-widest font-bold">Inquire More</span>
                    <div className="h-[1px] w-8 bg-primary/30" />
                  </div>
                </div>
              ))}
            </div>
          ) : query.trim() ? (
            <div className="p-12 text-center">
              <X className="w-8 h-8 text-muted-foreground/30 mx-auto mb-4" />
              <p className="text-sm text-muted-foreground font-mono uppercase tracking-widest">
                Zero Matches for "{query}"
              </p>
            </div>
          ) : null}
        </div>
      )}
    </div>

  );
} 