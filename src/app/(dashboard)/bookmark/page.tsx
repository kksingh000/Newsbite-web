'use client';

import { useState, useEffect } from 'react';
import { useBookmarks } from '@/context/BookmarkContext';
import { Card, CardContent } from '@/components/ui/card';
import NewsCard from '@/app/(dashboard)/news/_components/NewsCard';
// Define News type (aligned with database schema and NewsFeed)
interface News {
  id: string;
  title: string

  ;
  content: string;
  category: string | null;
  created_at: string;
  updated_at: string;
  published_at: string | null;
  is_published: boolean;
  author_id: string;
  image_url: string | null;
  timeAgo?: string;
}

export default function BookmarksPage() {
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { bookmarkedIds } = useBookmarks();

  // Fetch news and format timeAgo
  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/news');
        if (!response.ok) {
          throw new Error(`Failed to fetch news: ${response.status}`);
        }
        const data: News[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('Invalid response: news is not an array');
        }

        // Format news items with safe date parsing
        const formattedNews = data.map((item) => {
          let timeAgo = 'Date Unavailable';
          try {
            const date = new Date(item.published_at || item.created_at);
            if (!isNaN(date.getTime())) {
              timeAgo = date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              });
            }
          } catch (e) { }

          return {
            ...item,
            timeAgo,
            image_url: item.image_url || null,
          };
        });

        // Filter only bookmarked and published articles
        const bookmarkedNews = formattedNews.filter(
          (item) => bookmarkedIds.includes(item.id) && item.is_published
        );

        setNewsItems(bookmarkedNews);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load bookmarks');
      } finally {
        setIsLoading(false);
      }
    };
    fetchNews();
  }, [bookmarkedIds]);

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-5xl flex items-center justify-center h-64">
        <div className="flex flex-col items-center space-y-4">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin"></div>
          <span className="text-muted-foreground font-medium">Loading bookmarks...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-5xl flex items-center justify-center h-64">
        <div className="max-w-md w-full p-8 bg-white dark:bg-gray-800 rounded-xl shadow-lg text-center">
          <div className="text-red-500 text-5xl mb-4">!</div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-2">
            Oops! Something went wrong
          </h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-md"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-primary/20">
      <div className="container mx-auto px-4 py-16 max-w-[1440px]">
        {/* Saved Articles Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 animate-in fade-in slide-in-from-left-8 duration-1000">
          <div>
            <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight luxury-gradient-text mb-3">Saved Articles</h1>
            <p className="text-[10px] font-mono font-bold uppercase tracking-[0.4em] text-muted-foreground opacity-60">Personal Reading Collection</p>
          </div>

          <div className="hidden md:block">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-primary/60 px-5 py-2.5 rounded-2xl bg-primary/5 border border-primary/10 luxury-shadow">
              {newsItems.length} SAVED
            </span>
          </div>
        </div>

        {newsItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-[400px] rounded-[3rem] border border-dashed border-border/40 bg-primary/[0.02] animate-in fade-in zoom-in-95 duration-1000">
            <div className="w-16 h-16 rounded-full bg-primary/5 flex items-center justify-center mb-6">
              <div className="w-8 h-8 rounded-full border border-primary/20 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              </div>
            </div>
            <h3 className="text-xl font-serif font-bold mb-2">Your library is empty</h3>
            <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground">No saved articles found in your library.</p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 animate-in fade-in slide-in-from-bottom-8 duration-1000 fill-mode-both">
            {newsItems.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>

  );
}