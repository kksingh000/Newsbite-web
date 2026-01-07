'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
    FileText,
    Newspaper,
    Search,
    RefreshCw,
    Edit,
    Trash2,
    CheckCircle,
    Eye,
    MoreHorizontal
} from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

// Re-using NewsList might be tricky if it expects specific parent props.
// To ensure "Perfect" implementation, I will build specialized views here.

// ----------------------------------------------------------------------
// Types
// ----------------------------------------------------------------------
interface NewsItem {
    id: string;
    title: string;
    content: string;
    category: string;
    is_published: boolean;
    created_at: string;
    image_url: string;
}

interface ArticleItem {
    id: string;
    title: string;
    author_name: string;
    category: string;
    status: string;
    created_at: string;
}

// ----------------------------------------------------------------------
// Component
// ----------------------------------------------------------------------
export default function DraftsPage() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<'news' | 'articles'>('news');
    const [isLoading, setIsLoading] = useState(true);
    const [newsDrafts, setNewsDrafts] = useState<NewsItem[]>([]);
    const [articleDrafts, setArticleDrafts] = useState<ArticleItem[]>([]);
    const [search, setSearch] = useState('');

    const fetchData = async () => {
        setIsLoading(true);
        try {
            const [newsRes, articlesRes] = await Promise.all([
                api.get('/news?status=draft'),
                api.get('/articles?status=draft') // Using our new 'status' support
            ]);

            setNewsDrafts(Array.isArray(newsRes.data) ? newsRes.data : newsRes.data.data || []);
            setArticleDrafts(articlesRes.data.data || []);
        } catch (error) {
            toast.error('Failed to load drafts');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handlePublishNews = async (id: string) => {
        try {
            await api.put(`/news/${id}/publish`, { is_published: true });
            toast.success('News published successfully');
            setNewsDrafts(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            toast.error('Failed to publish news');
        }
    };

    const handlePublishArticle = async (id: string) => {
        try {
            await api.patch(`/articles/${id}/status`, { status: "published" });
            toast.success('Article published successfully');
            setArticleDrafts(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            toast.error('Failed to publish article');
        }
    };

    const handleDeleteNews = async (id: string) => {
        if (!confirm('Are you sure you want to delete this draft?')) return;
        try {
            await api.delete(`/news/${id}`);
            toast.success('Draft deleted');
            setNewsDrafts(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            toast.error('Failed to delete draft');
        }
    };

    const handleDeleteArticle = async (id: string) => {
        if (!confirm('Are you sure you want to delete this draft?')) return;
        try {
            await api.delete(`/articles/${id}`);
            toast.success('Draft deleted');
            setArticleDrafts(prev => prev.filter(item => item.id !== id));
        } catch (error) {
            toast.error('Failed to delete draft');
        }
    };

    // Filter Logic
    const filteredNews = newsDrafts.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.category?.toLowerCase().includes(search.toLowerCase())
    );

    const filteredArticles = articleDrafts.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.author_name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-black tracking-tighter text-foreground">Drafts Repository</h1>
                    <p className="text-muted-foreground font-medium mt-1">Manage unpublished content queues</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={fetchData}
                        className="rounded-xl hover:bg-muted"
                    >
                        <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
                    </Button>
                </div>
            </div>

            {/* Tabs & Controls */}
            <div className="flex flex-col lg:flex-row gap-6">
                {/* Custom Tabs */}
                <div className="flex p-1 bg-muted/30 rounded-2xl border border-border/50 backdrop-blur-sm self-start">
                    <button
                        onClick={() => setActiveTab('news')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${activeTab === 'news'
                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                            }`}
                    >
                        <Newspaper size={18} />
                        News Drafts
                        <Badge variant="secondary" className="ml-2 bg-background/20 text-current border-0">
                            {newsDrafts.length}
                        </Badge>
                    </button>
                    <button
                        onClick={() => setActiveTab('articles')}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all duration-300 ${activeTab === 'articles'
                            ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/20'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                            }`}
                    >
                        <FileText size={18} />
                        Article Drafts
                        <Badge variant="secondary" className="ml-2 bg-background/20 text-current border-0">
                            {articleDrafts.length}
                        </Badge>
                    </button>
                </div>

                {/* Search */}
                <div className="flex-1 relative group">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                    <Input
                        placeholder={`Search ${activeTab === 'news' ? 'news' : 'articles'}...`}
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-12 pl-12 rounded-2xl bg-card border-border/50 focus:ring-2 focus:ring-accent/50 font-bold"
                    />
                </div>
            </div>

            {/* Content Area */}
            <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader className="bg-muted/30">
                                <TableRow className="hover:bg-transparent border-border/50">
                                    <TableHead className="w-[45%] pl-8 text-[11px] font-black uppercase tracking-widest py-6">Title & Summary</TableHead>
                                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Category</TableHead>
                                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Created</TableHead>
                                    <TableHead className="pr-8 text-right text-[11px] font-black uppercase tracking-widest py-6">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <AnimatePresence mode="popLayout">
                                    {(activeTab === 'news' ? filteredNews : filteredArticles).length === 0 ? (
                                        <TableRow>
                                            <TableCell colSpan={4} className="h-64 text-center">
                                                <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                    <div className="w-16 h-16 rounded-2xl bg-muted/50 flex items-center justify-center mb-4">
                                                        {activeTab === 'news' ? <Newspaper size={32} /> : <FileText size={32} />}
                                                    </div>
                                                    <p className="font-bold">No drafts found</p>
                                                </div>
                                            </TableCell>
                                        </TableRow>
                                    ) : (
                                        (activeTab === 'news' ? filteredNews : filteredArticles).map((item: any) => (
                                            <motion.tr
                                                key={item.id}
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                layout
                                                className="group border-border/50 hover:bg-muted/30 transition-colors"
                                            >
                                                <TableCell className="pl-8 py-6">
                                                    <div className="space-y-1">
                                                        <p className="font-black text-foreground group-hover:text-accent transition-colors leading-tight line-clamp-1">
                                                            {item.title}
                                                        </p>
                                                        <p className="text-xs font-medium text-muted-foreground line-clamp-1">
                                                            {activeTab === 'news' ? 'News Draft' : `By ${item.author_name}`}
                                                        </p>
                                                    </div>
                                                </TableCell>
                                                <TableCell className="py-6">
                                                    <Badge variant="outline" className="rounded-lg font-bold border-border/50 bg-background/50 px-2.5 py-1 capitalize">
                                                        {item.category || 'General'}
                                                    </Badge>
                                                </TableCell>
                                                <TableCell className="py-6">
                                                    <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                                                        {new Date(item.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                    </p>
                                                </TableCell>
                                                <TableCell className="pr-8 py-6 text-right">
                                                    <div className="flex items-center justify-end gap-2">
                                                        <Button
                                                            onClick={() => router.push(activeTab === 'news' ? `/admin/news?editId=${item.id}` : `/admin/article/edit?id=${item.id}`)}
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-9 w-9 rounded-xl hover:bg-background hover:text-accent"
                                                            title="Edit"
                                                        >
                                                            <Edit size={16} />
                                                        </Button>

                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger asChild>
                                                                <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-background">
                                                                    <MoreHorizontal size={16} />
                                                                </Button>
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2">
                                                                <DropdownMenuItem
                                                                    onClick={() => activeTab === 'news' ? handlePublishNews(item.id) : handlePublishArticle(item.id)}
                                                                    className="gap-2 cursor-pointer rounded-xl font-bold text-green-500 focus:text-green-600"
                                                                >
                                                                    <CheckCircle size={16} /> Publish Now
                                                                </DropdownMenuItem>
                                                                {activeTab === 'articles' && (
                                                                    <DropdownMenuItem
                                                                        onClick={() => router.push(`/articles/${item.id}`)}
                                                                        className="gap-2 cursor-pointer rounded-xl font-bold"
                                                                    >
                                                                        <Eye size={16} /> Preview
                                                                    </DropdownMenuItem>
                                                                )}
                                                                <DropdownMenuSeparator />
                                                                <DropdownMenuItem
                                                                    onClick={() => activeTab === 'news' ? handleDeleteNews(item.id) : handleDeleteArticle(item.id)}
                                                                    className="gap-2 cursor-pointer rounded-xl font-bold text-destructive focus:text-destructive"
                                                                >
                                                                    <Trash2 size={16} /> Delete
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>
                                                </TableCell>
                                            </motion.tr>
                                        ))
                                    )}
                                </AnimatePresence>
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
