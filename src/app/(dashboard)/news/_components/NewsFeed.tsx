'use client';

import useSWR from 'swr';
import { newsService } from '@/services/news.service';
import NewsCard from './NewsCard';
import { Button } from '@/components/ui/button';
import { RefreshCw, LayoutGrid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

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
  const { data: newsData, error, isLoading } = useSWR(
    ['news-feed', filters.category],
    () => newsService.getAllNews({
      category: filters.category === 'All' ? undefined : filters.category,
      limit: 20
    })
  );

  const newsItems: News[] = (newsData || [])
    .filter((item) => item.is_published)
    .map((item) => ({
      ...item,
      category: typeof item.category === 'object' ? (item.category as any)?.name : item.category, // Handle both cases safer
      timeAgo: new Date(item.published_at || item.created_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    })) as News[]; // Cast safely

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
    <div className="mt-12 space-y-16">
      {/* Feed Status Header */}
      <div className="flex items-center justify-between border-b border-border/40 pb-6">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-accent animate-pulse" />
          <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground">
            Bureaus Live: {newsItems.length} Reports Logged
          </h3>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:block text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Sort: Latest Update</span>
          <div className="h-4 w-px bg-border/40 hidden md:block" />
          <div className="flex items-center gap-2 p-1 bg-muted/40 rounded-sm">
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-sm bg-background shadow-sm text-accent">
              <LayoutGrid size={14} />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7 rounded-sm text-muted-foreground/50 cursor-not-allowed">
              <List size={14} />
            </Button>
          </div>
        </div>
      </div>

      {newsItems.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-32 text-center"
        >
          <div className="w-16 h-16 rounded-sm bg-muted/50 flex items-center justify-center text-muted-foreground/40 mb-6 architectural-line border">
            <LayoutGrid size={24} strokeWidth={1} />
          </div>
          <p className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground italic">No Active Reports in Selected Sector</p>
        </motion.div>
      ) : (
        <div className="space-y-12">
          {/* Hierarchical Top Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* FEATURED STORY (2/3) */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-accent pl-1">Primary Dispatch</h4>
              <NewsCard article={newsItems[0]} className="lg:p-8" />
            </div>

            {/* SIDEBAR QUICK FEED (1/3) */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground pl-1">Rapid Intelligence</h4>
              <div className="flex flex-col gap-6 h-full">
                {newsItems.slice(1, 4).map((article) => (
                  <Link
                    key={article.id}
                    href={`/news/${article.id}`}
                    className="group flex gap-4 p-4 bg-muted/20 border border-transparent hover:border-border/50 hover:bg-background transition-all duration-300 rounded-sm"
                  >
                    {article.image_url && (
                      <div className="w-20 h-20 shrink-0 overflow-hidden rounded-sm grayscale group-hover:grayscale-0 transition-all duration-700">
                        <img src={article.image_url} alt="" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <div className="flex flex-col gap-1.5 min-w-0">
                      <span className="text-[8px] font-black text-accent uppercase tracking-widest">{article.category}</span>
                      <h5 className="text-sm font-serif font-bold leading-snug line-clamp-2 group-hover:text-accent transition-colors">{article.title}</h5>
                      <span className="text-[8px] font-medium text-muted-foreground uppercase">{article.timeAgo}</span>
                    </div>
                  </Link>
                ))}

                {/* Visual Placeholder for depth */}
                <div className="mt-auto p-6 bg-accent/5 border border-accent/10 rounded-sm flex flex-col gap-2 items-center text-center">
                  <span className="text-[9px] font-black uppercase tracking-widest text-accent">NewsBite Verified</span>
                  <p className="text-[10px] font-medium text-muted-foreground leading-relaxed">Global network of trusted contributors providing real-time data.</p>
                </div>
              </div>
            </div>
          </div>

          {/* SECONDARY GRID */}
          <div className="pt-12 border-t border-border/40">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground mb-8">Bureau Archive</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <AnimatePresence mode="popLayout">
                {newsItems.slice(4).map((article) => (
                  <NewsCard key={article.id} article={article} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NewsFeed;