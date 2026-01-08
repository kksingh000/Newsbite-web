'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import {
    Search,
    Plus,
    RefreshCw,
    MoreHorizontal,
    Edit,
    Trash2,
    Eye,
    Filter,
    FileText,
    CheckCircle,
    Clock,
    FileEdit
} from 'lucide-react';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
import { Badge } from "@/components/ui/badge";

interface Article {
    id: string;
    title: string;
    subtitle: string;
    author_name: string;
    category: string;
    status: 'draft' | 'publish' | 'scheduled';
    scheduled_date: string | null;
    created_at: string;
    tags: string[];
}

import ArticleForm from './components/ArticleForm';

export default function AdminArticlesPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const [articles, setArticles] = useState<Article[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    // const [statusFilter, setStatusFilter] = useState('all'); // Removed local state
    const [pagination, setPagination] = useState<any>(null);
    const [editingArticle, setEditingArticle] = useState<Article | null>(null);
    const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
    const [listKey, setListKey] = useState(0);

    const statusFilter = searchParams.get('status') || 'all'; // Derived from URL

    const fetchArticles = async () => {
        setIsLoading(true);
        try {
            const params = new URLSearchParams({
                status: statusFilter,
                page: (searchParams.get('page') || '1'),
                limit: '10',
                sort: 'created_at',
                order: 'desc',
                ...(searchParams.get('search') && { search: searchParams.get('search')! })
            });

            const response = await api.get(`/articles?${params.toString()}`);
            if (response.data) {
                // Determine if it's new structure with pagination or legacy array
                if (response.data.data && Array.isArray(response.data.data)) {
                    setArticles(response.data.data);
                    setPagination(response.data.pagination);
                } else if (Array.isArray(response.data)) {
                    // Fallback for older API shape if any
                    setArticles(response.data);
                    setPagination(null);
                } else if (response.data.articles) {
                    // Fallback for another shape
                    setArticles(response.data.articles);
                    setPagination(response.data.pagination);
                } else {
                    setArticles([]);
                }
            } else {
                setArticles([]);
            }
        } catch (err: any) {
            toast.error('Failed to sync articles stream');
            if (err.response?.status === 401 || err.response?.status === 403) {
                router.push('/login');
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Debounced Search
    useEffect(() => {
        const handler = setTimeout(() => {
            const currentSearch = searchParams.get('search') || '';
            if (searchTerm === currentSearch) return;

            const params = new URLSearchParams(searchParams.toString());
            if (searchTerm) {
                params.set('search', searchTerm);
                params.set('page', '1');
            } else {
                params.delete('search');
                params.delete('page');
            }
            router.replace(`/admin/article?${params.toString()}`, { scroll: false });
        }, 500);
        return () => clearTimeout(handler);
    }, [searchTerm, searchParams, router]);

    useEffect(() => {
        fetchArticles();
    }, [searchParams, listKey]); // Re-fetch when URL params change

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', newPage.toString());
        router.replace(`/admin/article?${params.toString()}`, { scroll: false });
    };

    const handleDelete = async (id: string) => {
        if (!confirm('Are you sure you want to delete this article?')) return;
        try {
            await api.delete(`/articles/${id}`);
            setArticles(articles.filter((article) => article.id !== id));
            // Check if we are editing the deleted one
            if (editId === id) {
                const params = new URLSearchParams(searchParams.toString());
                params.delete('editId');
                router.replace(`/admin/article?${params.toString()}`, { scroll: false });
            }
            toast.success('Article permanently removed');
        } catch (err: any) {
            toast.error(err.response?.data?.error || 'Removal failed');
        }
    }

    const handleStatusChange = async (id: string, status: 'draft' | 'publish' | 'scheduled') => {
        try {
            await api.patch(`/articles/${id}/status`, { status });
            setArticles(articles.map((article) =>
                article.id === id ? { ...article, status } : article
            ));
            if (editingArticle?.id === id) setEditingArticle(null); // Clear editing if status of edited article changes
            toast.success(`Broadcasting status: ${status.toUpperCase()}`);
        } catch (err: any) {
            toast.error('Status transition failed');
        }
    };

    // URL-based editing state
    const editId = searchParams.get('editId');

    // Sync editing state with URL
    useEffect(() => {
        if (editId) {
            // If we already have the article in the list, use it (opt: re-fetch to be safe)
            // For safety and full data, let's fetch individual
            const fetchOne = async () => {
                try {
                    const { data } = await api.get(`/articles/${editId}`);
                    setEditingArticle(data);
                    // Scroll to top
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                } catch (err) {
                    toast.error('Failed to load article for editing');
                    // Clear param if fail?
                }
            }
            fetchOne();
        } else {
            setEditingArticle(null);
        }
    }, [editId]);

    // ... (fetchArticles effect remains) ...

    const handleSuccess = () => {
        setListKey(prev => prev + 1);
        // Remove editId from URL
        const params = new URLSearchParams(searchParams.toString());
        params.delete('editId');
        router.replace(`/admin/article?${params.toString()}`, { scroll: false });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    const getStatusBadge = (status: string) => {
        switch (status) {
            case 'publish':
                return <Badge className="bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20 gap-1.5 font-bold"><CheckCircle size={12} /> Published</Badge>;
            case 'scheduled':
                return <Badge className="bg-blue-500/10 text-blue-500 hover:bg-blue-500/20 border-blue-500/20 gap-1.5 font-bold"><Clock size={12} /> Scheduled</Badge>;
            default:
                return <Badge className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20 border-orange-500/20 gap-1.5 font-bold"><FileEdit size={12} /> Draft</Badge>;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 selection:bg-accent selection:text-accent-foreground pb-20"
        >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Article Hub</h1>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <FileText size={14} className="text-accent" />
                        Management & Editorial Queue
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {editingArticle && (
                        <Button
                            className="h-12 px-6 rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-primary/20"
                            onClick={() => {
                                const params = new URLSearchParams(searchParams.toString());
                                params.delete('editId');
                                router.replace(`/admin/article?${params.toString()}`, { scroll: false });
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                        >
                            <Plus size={18} />
                            New Entry
                        </Button>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
                <div className="xl:col-span-1 space-y-6">
                    <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md sticky top-24">
                        <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                            <CardTitle className="text-2xl font-black tracking-tighter">
                                {editingArticle ? "Edit Manuscript" : "New Manuscript"}
                            </CardTitle>
                            <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                                {editingArticle ? "Refining content" : "Drafting fresh content"}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8">
                            <ArticleForm
                                key={editingArticle ? editingArticle.id : 'new'}
                                initialData={editingArticle}
                                onSuccess={handleSuccess}
                                onCancel={() => {
                                    const params = new URLSearchParams(searchParams.toString());
                                    params.delete('editId');
                                    router.replace(`/admin/article?${params.toString()}`, { scroll: false });
                                }}
                            />
                        </CardContent>
                    </Card>
                </div>

                <div className="xl:col-span-2 space-y-6">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                        <div className="relative group flex-1 min-w-[300px]">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                            <Input
                                placeholder="Search articles..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="h-12 pl-12 rounded-2xl bg-card border-border/50 focus:ring-2 focus:ring-accent/50 font-bold"
                            />
                        </div>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="h-12 rounded-2xl gap-2 font-bold border-border/50 hover:bg-muted">
                                    <Filter size={18} />
                                    {statusFilter.toUpperCase()}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2 border-border/50 shadow-2xl">
                                <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-2 py-1.5">Filter Status</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                {['all', 'publish', 'draft', 'scheduled'].map((s) => (
                                    <DropdownMenuItem
                                        key={s}
                                        onClick={() => {
                                            const params = new URLSearchParams(searchParams.toString());
                                            if (s === 'all') params.delete('status');
                                            else params.set('status', s);
                                            params.set('page', '1'); // Reset page
                                            router.replace(`/admin/article?${params.toString()}`, { scroll: false });
                                        }}
                                        className="rounded-xl font-bold cursor-pointer capitalize"
                                    >
                                        {s}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setListKey(p => p + 1)}
                            disabled={isLoading}
                            className="h-12 w-12 rounded-2xl hover:bg-muted"
                        >
                            <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
                        </Button>
                    </div>

                    <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
                        <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                            <div className="flex items-center justify-between">
                                <div>
                                    <CardTitle className="text-2xl font-black tracking-tighter">Content Repository</CardTitle>
                                    <CardDescription className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60 mt-1">
                                        {pagination ? `${pagination.total} articles found` : `${articles.length} articles loaded`}
                                    </CardDescription>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="overflow-x-auto">
                                <Table>
                                    <TableHeader className="bg-muted/30">
                                        <TableRow className="hover:bg-transparent border-border/50">
                                            <TableHead className="w-[45%] pl-8 text-[11px] font-black uppercase tracking-widest py-6">Title & Narrative</TableHead>
                                            <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Category</TableHead>
                                            <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Status</TableHead>
                                            <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Timeline</TableHead>
                                            <TableHead className="pr-8 text-right text-[11px] font-black uppercase tracking-widest py-6">Operations</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        <AnimatePresence mode="popLayout">
                                            {isLoading ? (
                                                [1, 2, 3, 4, 5].map((i) => (
                                                    <TableRow key={i} className="animate-pulse border-border/10">
                                                        <TableCell colSpan={5} className="py-10 px-8">
                                                            <div className="h-6 bg-muted rounded-full w-2/3" />
                                                        </TableCell>
                                                    </TableRow>
                                                ))
                                            ) : articles.length === 0 ? (
                                                <TableRow>
                                                    <TableCell colSpan={5} className="py-20 text-center">
                                                        <div className="flex flex-col items-center justify-center text-muted-foreground">
                                                            <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground mb-4">
                                                                <FileText size={32} />
                                                            </div>
                                                            <p className="font-bold">No manuscripts matching criteria</p>
                                                        </div>
                                                    </TableCell>
                                                </TableRow>
                                            ) : (
                                                articles.map((article) => (
                                                    <motion.tr
                                                        key={article.id}
                                                        layout
                                                        initial={{ opacity: 0 }}
                                                        animate={{ opacity: 1 }}
                                                        exit={{ opacity: 0 }}
                                                        className="group border-border/50 hover:bg-muted/30 transition-colors"
                                                    >
                                                        <TableCell className="pl-8 py-6">
                                                            <div className="space-y-1">
                                                                <p className="font-black text-foreground group-hover:text-accent transition-colors leading-tight line-clamp-1">{article.title}</p>
                                                                <p className="text-xs font-medium text-muted-foreground">Original by {article.author_name}</p>
                                                            </div>
                                                        </TableCell>
                                                        <TableCell className="py-6">
                                                            <Badge variant="outline" className="rounded-lg font-bold border-border/50 bg-background/50 px-2.5 py-1 capitalize">
                                                                {article.category}
                                                            </Badge>
                                                        </TableCell>
                                                        <TableCell className="py-6">
                                                            {getStatusBadge(article.status)}
                                                        </TableCell>
                                                        <TableCell className="py-6">
                                                            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">
                                                                {new Date(article.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                            </p>
                                                        </TableCell>
                                                        <TableCell className="pr-8 py-6 text-right">
                                                            <DropdownMenu>
                                                                <DropdownMenuTrigger asChild>
                                                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-background shadow-sm">
                                                                        <MoreHorizontal size={18} />
                                                                    </Button>
                                                                </DropdownMenuTrigger>
                                                                <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 border-border/50 shadow-2xl">
                                                                    <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-2 py-1.5">Editorial Actions</DropdownMenuLabel>
                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuItem onClick={() => {
                                                                        const params = new URLSearchParams(searchParams.toString());
                                                                        params.set('editId', article.id);
                                                                        router.replace(`/admin/article?${params.toString()}`, { scroll: false });
                                                                    }} className="rounded-xl font-bold cursor-pointer py-3 gap-3">
                                                                        <Edit size={16} className="text-accent" /> Edit Manuscript
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem onClick={() => router.push(`/articles/${article.id}`)} className="rounded-xl font-bold cursor-pointer py-3 gap-3">
                                                                        <Eye size={16} className="text-blue-500" /> Preview Render
                                                                    </DropdownMenuItem>

                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-2 py-1.5">Transition Flow</DropdownMenuLabel>
                                                                    <DropdownMenuItem onClick={() => handleStatusChange(article.id, 'publish')} className="rounded-xl font-bold cursor-pointer py-2 gap-3">
                                                                        <CheckCircle size={16} className="text-green-500" /> Mark as Published
                                                                    </DropdownMenuItem>
                                                                    <DropdownMenuItem onClick={() => handleStatusChange(article.id, 'draft')} className="rounded-xl font-bold cursor-pointer py-2 gap-3">
                                                                        <FileEdit size={16} className="text-orange-500" /> Set to Draft
                                                                    </DropdownMenuItem>

                                                                    <DropdownMenuSeparator />
                                                                    <DropdownMenuItem onClick={() => handleDelete(article.id)} className="rounded-xl font-bold cursor-pointer py-3 gap-3 text-destructive focus:bg-destructive focus:text-destructive-foreground">
                                                                        <Trash2 size={16} /> Delete Article
                                                                    </DropdownMenuItem>
                                                                </DropdownMenuContent>
                                                            </DropdownMenu>
                                                        </TableCell>
                                                    </motion.tr>
                                                )))}
                                        </AnimatePresence>
                                    </TableBody>
                                </Table>
                            </div>

                            {/* Pagination Controls */}
                            {pagination && pagination.totalPages > 1 && (
                                <div className="flex items-center justify-between p-6 border-t border-border/50">
                                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                                        Page {pagination.page} of {pagination.totalPages}
                                    </p>
                                    <div className="flex gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            disabled={pagination.page <= 1}
                                            onClick={() => handlePageChange(pagination.page - 1)}
                                            className="rounded-xl font-bold border-border/50"
                                        >
                                            Previous
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            disabled={pagination.page >= pagination.totalPages}
                                            onClick={() => handlePageChange(pagination.page + 1)}
                                            className="rounded-xl font-bold border-border/50"
                                        >
                                            Next
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </motion.div>
    );
}
