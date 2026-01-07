'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Newspaper, Plus, Search, Filter, RefreshCw } from 'lucide-react';
import NewsForm from "./_components/NewsForm";
import NewsList from "./_components/NewsList";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { api } from '@/lib/api'; // Added api
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export default function NewsPage() {
  const [editingNews, setEditingNews] = useState<any>(null)
  const [listKey, setListKey] = useState(0)
  const searchParams = useSearchParams();
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');

  // Handle URL-based edit (e.g. from Drafts page)
  useEffect(() => {
    const editId = searchParams.get('editId');
    if (editId) {
      const fetchNewsToEdit = async () => {
        try {
          const { data } = await api.get(`/news/${editId}`);
          setEditingNews(data);
          // Clean URL without refresh
          router.replace('/admin/news');
        } catch (e) {
          console.error("Failed to load news for editing", e);
        }
      };
      fetchNewsToEdit();
    }
  }, [searchParams, router]);

  // Debounced Search Effect
  useEffect(() => {
    const handler = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (searchTerm) {
        params.set('search', searchTerm);
        params.set('page', '1'); // Reset to page 1 for new search
      } else {
        params.delete('search');
        params.delete('page'); // Also remove page if search is cleared
      }
      router.replace(`/admin/news?${params.toString()}`, { scroll: false });
    }, 500); // 500ms delay

    return () => clearTimeout(handler);
  }, [searchTerm, router, searchParams]); // Include searchParams to ensure we're always working with the latest URL state

  const handleSuccess = () => {
    setListKey(prev => prev + 1)
    setEditingNews(null)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 pb-20 selection:bg-accent selection:text-accent-foreground"
    >
      {/* Header Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">News Terminal</h1>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Newspaper size={14} className="text-accent" />
            Global Feed & Rapid Response Management
          </p>
        </div>

        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="h-12 rounded-2xl gap-2 font-bold border-border/50">
                <Filter size={18} />
                Filters
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2 border-border/50 shadow-2xl">
              <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-2 py-1.5">Filter Status</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {['all', 'published', 'draft'].map((s) => (
                <DropdownMenuItem
                  key={s}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams.toString());
                    if (s === 'all') params.delete('status');
                    else params.set('status', s);
                    router.replace(`/admin/news?${params.toString()}`, { scroll: false });
                  }}
                  className="rounded-xl font-bold cursor-pointer capitalize"
                >
                  {s}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            className="h-12 px-6 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-primary/20"
            onClick={() => {
              setEditingNews(null)
              // Optionally scroll to form
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
          >
            <Plus size={18} />
            Create Update
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
        {/* Left: News Form (Compose) */}
        <div className="xl:col-span-1 space-y-6">
          <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md sticky top-24">
            <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
              <CardTitle className="text-2xl font-black tracking-tighter">
                {editingNews ? "Edit Update" : "Draft Update"}
              </CardTitle>
              <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                {editingNews ? "Modify existing broadcast" : "Broadcast new information to the feed"}
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <NewsForm
                key={editingNews ? editingNews.id : 'new'}
                initialData={editingNews}
                onSuccess={handleSuccess}
                onCancel={() => setEditingNews(null)}
              />
            </CardContent>
          </Card>
        </div>

        {/* Right: News List (Manage) */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex items-center justify-between gap-4 mb-2">
            <div className="relative group flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
              <Input
                placeholder="Search news..."
                onChange={(e) => setSearchTerm(e.target.value)}
                value={searchTerm}
                className="h-12 pl-12 rounded-2xl bg-card border-border/50 focus:ring-2 focus:ring-accent/50 font-bold shadow-sm"
              />
            </div>
            <Button
              variant="ghost"
              size="icon"
              className="h-12 w-12 rounded-2xl hover:bg-muted shadow-sm border border-border/20"
              onClick={() => setListKey(prev => prev + 1)}
            >
              <RefreshCw size={18} />
            </Button>
          </div>

          <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
            <CardHeader className="p-8 border-b border-border/10">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-black tracking-tighter uppercase tracking-widest text-xs text-muted-foreground">Live News Stream</CardTitle>
                <span className="text-[10px] font-black uppercase tracking-widest text-accent px-3 py-1 bg-accent/10 rounded-full">Automated Refresh</span>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="max-h-[800px] overflow-y-auto custom-scrollbar p-6">
                <NewsList
                  key={listKey + (searchParams.get('search') || '') + (searchParams.get('page') || '') + (searchParams.get('status') || '')}
                  search={searchParams.get('search') || ''}
                  page={parseInt(searchParams.get('page') || '1')}
                  status={searchParams.get('status') || ''}
                  onEdit={(item) => {
                    setEditingNews(item)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}
