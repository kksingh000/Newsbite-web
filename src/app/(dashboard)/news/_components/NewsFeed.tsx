'use client';

import { useState, useEffect } from 'react';
import NewsCard from './NewsCard';
import { Button } from '@/components/ui/button';
import { RefreshCw, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface News {
  id: string;
  title: string;
  content: string;
  category: string | null;
  created_at: string;
  published_at: string | null;
  is_published: boolean;
  image_url: string | null;
  timeAgo?: string;
}

interface NewsFeedProps {
  filters: {
    date: Date | undefined;
    category: string;
  };
}

const NewsFeed: React.FC<NewsFeedProps> = ({ filters }) => {
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNews = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const response = await fetch('/api/news');
        if (!response.ok) throw new Error(`Failed to fetch news`);
        const responseData = await response.json();
        const data: News[] = Array.isArray(responseData) ? responseData : (responseData.data || []);

        const formattedNews = data
          .filter((item) => item.is_published)
          .map((item) => ({
            ...item,
            timeAgo: new Date(item.published_at || item.created_at).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
              year: 'numeric',
            })
          }));

        let filteredNews = formattedNews;

        if (filters.category && filters.category !== 'All') {
          filteredNews = filteredNews.filter((item) =>
            item.category?.toLowerCase() === filters.category.toLowerCase()
          );
        }

        // Sort by date descending
        filteredNews.sort((a, b) =>
          new Date(b.published_at || b.created_at).getTime() -
          new Date(a.published_at || a.created_at).getTime()
        );

        setNewsItems(filteredNews);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load news');
      } finally {
        setIsLoading(false);
      }
    };
    fetchNews();
  }, [filters]);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="h-[450px] rounded-[2rem] bg-muted/50 animate-pulse border border-border/50" />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-20 flex flex-col items-center text-center max-w-md mx-auto">
        <div className="w-20 h-20 rounded-3xl bg-destructive/10 flex items-center justify-center text-destructive mb-6">
          <RefreshCw size={32} />
        </div>
        <h2 className="text-2xl font-heading font-black tracking-tighter mb-2">Sync Failed</h2>
        <p className="text-muted-foreground font-medium mb-8">We couldn't retrieve the latest headlines. Please check your connection.</p>
        <Button onClick={() => window.location.reload()} variant="outline" className="rounded-xl px-10 font-bold">Retry Connection</Button>
      </div>
    );
  }

  return (
    <div className="mt-12 space-y-12">
      <div className="flex items-center justify-between border-b border-border/50 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
            Displaying {newsItems.length} Stories
          </h3>
        </div>
        <div className="flex items-center gap-2 p-1 bg-muted/50 rounded-xl">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg bg-background shadow-sm text-accent">
            <LayoutGrid size={16} />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg text-muted-foreground opacity-50 cursor-not-allowed">
            <List size={16} />
          </Button>
        </div>
      </div>

      {newsItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-24 text-center"
        >
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground mb-4">
            <LayoutGrid size={24} />
          </div>
          <p className="text-muted-foreground font-bold italic tracking-wide">No stories found matching your selection.</p>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {newsItems.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default NewsFeed;