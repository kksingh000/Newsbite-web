'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Search } from 'lucide-react';
import Image from 'next/image';
import { getImageUrl } from '@/lib/image-utils';
import { cn } from '@/lib/utils';
import { LayoutSection } from "@/components/LayoutSection";

import { Article } from "@/types/article";

interface ArticlesResponse {
  data: Article[];
  pagination: {
    totalPages: number;
    page: number;
    total: number;
  };
}

import ArticleCard from './_components/article-card';

export default function ArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState<string>('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const articlesPerPage = 10;

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 500);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch articles
  useEffect(() => {
    const fetchArticles = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          page: page.toString(),
          limit: articlesPerPage.toString(),
        });

        if (selectedCategory && selectedCategory !== 'All Categories') {
          params.append('category', selectedCategory);
        }

        if (debouncedSearchQuery) {
          params.append('search', debouncedSearchQuery);
        }

        const response = await fetch(`/api/articles?${params.toString()}`);

        if (!response.ok) {
          throw new Error(`Failed to fetch articles: ${response.status}`);
        }

        const data: ArticlesResponse = await response.json();
        const articlesList = data.data;

        if (!Array.isArray(articlesList)) {
          throw new Error('Invalid response: articles is not an array');
        }

        setArticles(articlesList);
        setTotalPages(data.pagination?.totalPages || 1);

        if (!selectedCategory && !debouncedSearchQuery && articlesList.length > 0) {
          const uniqueCategories = Array.from(new Set(articlesList.map((a: Article) => a.category)));
          setCategories(prev => {
            const newCats = Array.from(new Set([...prev, ...uniqueCategories]));
            return newCats.sort();
          });
        }
      } catch (err) {
        console.error('Error fetching articles:', err);
        setError(err instanceof Error ? err.message : 'Failed to load articles');
      } finally {
        setIsLoading(false);
      }
    };
    fetchArticles();
  }, [page, selectedCategory, debouncedSearchQuery]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setPage(1);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (error) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center p-8">
        <div className="w-16 h-16 rounded-sm bg-destructive/10 flex items-center justify-center text-destructive mb-6">
          <Search size={32} />
        </div>
        <h2 className="text-2xl font-serif font-black mb-2">Registry Connection Failed</h2>
        <p className="text-muted-foreground mb-8 text-center max-w-sm">{error}</p>
        <button onClick={() => window.location.reload()} className="news-badge bg-zinc-950 px-8 py-3 h-auto">Retry Intelligence Sync</button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background pb-32 overflow-x-hidden">
      {/* Editorial Header */}
      <LayoutSection className="pt-32 md:pt-40 pb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-border/40 pb-16">
          <div className="max-w-2xl space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-[2px] bg-accent" />
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent">Editorial Bureau</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tighter leading-none">
              In-Depth <span className="text-muted-foreground/40 italic">Analysis</span>
            </h1>
            <p className="text-muted-foreground font-medium max-w-lg leading-relaxed text-lg">
              Explore our curated selection of verified long-form features and investigative reports from global correspondents.
            </p>
          </div>

          <div className="flex flex-col gap-6 w-full md:w-auto">
            <div className="relative group w-full md:w-96">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={16} />
              <input
                type="text"
                placeholder="SEARCH ARCHIVE..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-14 pr-6 py-4 bg-muted/30 border border-border/40 focus:border-accent/40 focus:ring-4 focus:ring-accent/5 rounded-2xl text-xs font-bold uppercase tracking-widest outline-none transition-all"
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
              <button
                onClick={() => handleCategoryChange('')}
                className={cn(
                  "whitespace-nowrap px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-full border transition-all",
                  !selectedCategory ? "bg-accent text-white border-accent shadow-lg shadow-accent/20" : "bg-card border-border/50 text-muted-foreground hover:border-accent/40 hover:bg-accent/5"
                )}
              >
                All Sectors
              </button>
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={cn(
                    "whitespace-nowrap px-6 py-2.5 text-[10px] font-black uppercase tracking-widest rounded-full border transition-all",
                    selectedCategory === cat ? "bg-accent text-white border-accent shadow-lg shadow-accent/20" : "bg-card border-border/50 text-muted-foreground hover:border-accent/40 hover:bg-accent/5"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </LayoutSection>

      {/* Content Feed */}
      <LayoutSection className="pt-0 pb-20">
        {isLoading && articles.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-96 bg-muted/40 animate-pulse rounded-sm border border-border/40" />
            ))}
          </div>
        ) : articles.length === 0 ? (
          <div className="py-32 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-sm bg-muted/30 border border-border/40 flex items-center justify-center text-muted-foreground/40 mb-6">
              <Search size={24} />
            </div>
            <h3 className="text-lg font-serif font-black mb-2">No Reports Found</h3>
            <p className="text-muted-foreground text-xs uppercase tracking-widest">Adjust your parameters or clear active filters.</p>
          </div>
        ) : (
          <div className="space-y-20">
            {/* Hierarchical Top Section */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              {/* Featured Article (2/3) */}
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="flex items-center gap-4 pl-1">
                  <span className="news-badge bg-zinc-950">Primary Feature</span>
                  <div className="h-px flex-1 bg-border/40" />
                </div>
                <ArticleCard article={articles[0]} className="lg:p-8" />
              </div>

              {/* Trending Sidebar (1/3) */}
              <div className="lg:col-span-4 flex flex-col gap-6">
                <div className="flex items-center gap-4 pl-1">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Editor's Pick</span>
                  <div className="h-px flex-1 bg-border/40" />
                </div>
                <div className="flex flex-col gap-8">
                  {articles.slice(1, 4).map(article => (
                    <Link
                      key={article.id}
                      href={`/articles/${article.id}`}
                      className="group flex gap-5 p-2 transition-all"
                    >
                      <div className="w-24 h-24 shrink-0 overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700">
                        <img src={getImageUrl(article.image_url)} className="w-full h-full object-cover" alt="" />
                      </div>
                      <div className="flex flex-col gap-2 min-w-0">
                        <span className="text-[8px] font-black text-accent uppercase tracking-widest">{article.category}</span>
                        <h4 className="text-sm font-serif font-bold leading-tight line-clamp-2 group-hover:text-accent transition-colors">{article.title}</h4>
                        <div className="flex items-center gap-3 text-[8px] font-bold text-muted-foreground/60 uppercase">
                          <span>{article.read_time}</span>
                          <span>•</span>
                          <span>{new Date(article.date).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </Link>
                  ))}

                  <div className="mt-4 p-6 bg-accent/5 border border-accent/10 rounded-sm">
                    <p className="text-[10px] font-serif italic text-muted-foreground leading-relaxed">
                      "Editorial excellence is the bedrock of societal progress."
                    </p>
                    <div className="mt-3 text-[8px] font-black uppercase tracking-widest text-accent">— NewsBite Bureau</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Standard Grid */}
            <div className="pt-16 border-t border-border/40">
              <div className="flex items-center justify-between mb-12">
                <h3 className="text-[11px] font-black uppercase tracking-[0.4em] text-foreground">Complete Archive</h3>
                <div className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Page {page} of {totalPages}</div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {articles.slice(4).map((article) => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Pagination Console */}
        {totalPages > 1 && (
          <div className="mt-20 flex justify-center items-center gap-6">
            <button
              onClick={() => handlePageChange(page - 1)}
              disabled={page === 1}
              className={cn(
                "w-12 h-12 rounded-sm border flex items-center justify-center transition-all",
                page === 1 ? "opacity-20 cursor-not-allowed" : "border-border/60 hover:border-accent hover:text-accent"
              )}
            >
              <ArrowLeft size={18} />
            </button>
            <div className="flex items-center gap-2">
              {[...Array(totalPages)].map((_, i) => (
                <button
                  key={i}
                  onClick={() => handlePageChange(i + 1)}
                  className={cn(
                    "w-10 h-10 rounded-sm text-[10px] font-black transition-all",
                    page === i + 1 ? "bg-accent text-white shadow-lg shadow-accent/20" : "hover:bg-muted"
                  )}
                >
                  {i + 1}
                </button>
              ))}
            </div>
            <button
              onClick={() => handlePageChange(page + 1)}
              disabled={page === totalPages}
              className={cn(
                "w-12 h-12 rounded-sm border flex items-center justify-center transition-all",
                page === totalPages ? "opacity-20 cursor-not-allowed" : "border-border/60 hover:border-accent hover:text-accent"
              )}
            >
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </LayoutSection>
    </main>

  );
}
