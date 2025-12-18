'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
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

export default function AdminArticlesPage() {
    const router = useRouter();
    const [articles, setArticles] = useState<Article[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const fetchArticles = async () => {
        setIsLoading(true);
        try {
            let url = '/articles';
            if (statusFilter !== 'all') {
                url += `?status=${statusFilter}`;
            }

            const response = await api.get(url);
            if (response.data?.data) {
                setArticles(response.data.data);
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

    useEffect(() => {
        fetchArticles();
    }, [statusFilter]);

    const handleDelete = async (id: string) => {
        try {
            await api.delete(`/articles/${id}`);
            setArticles(articles.filter((article) => article.id !== id));
            toast.success('Article permanently removed');
        } catch (err: any) {
            toast.error(err.response?.data?.error || 'Removal failed');
        }
    };

    const handleStatusChange = async (id: string, status: 'draft' | 'publish' | 'scheduled') => {
        try {
            await api.patch(`/articles/${id}/status`, { status });
            setArticles(articles.map((article) =>
                article.id === id ? { ...article, status } : article
            ));
            toast.success(`Broadcasting status: ${status.toUpperCase()}`);
        } catch (err: any) {
            toast.error('Status transition failed');
        }
    };

    const filteredArticles = articles.filter((article) =>
        article.title.toLowerCase().includes(search.toLowerCase()) ||
        article.author_name.toLowerCase().includes(search.toLowerCase())
    );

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
            className="space-y-10 selection:bg-accent selection:text-accent-foreground"
        >
            {/* Control Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Article Hub</h1>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <FileText size={14} className="text-accent" />
                        Management & Editorial Queue
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative group flex-1 min-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                        <Input
                            placeholder="Search by title or author..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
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
                                    onClick={() => setStatusFilter(s)}
                                    className="rounded-xl font-bold cursor-pointer capitalize"
                                >
                                    {s}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>

                    <Button
                        onClick={() => router.push('/admin/article/new')}
                        className="h-12 px-6 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-accent/20"
                    >
                        <Plus size={18} />
                        New Entry
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={fetchArticles}
                        disabled={isLoading}
                        className="h-12 w-12 rounded-2xl hover:bg-muted"
                    >
                        <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
                    </Button>
                </div>
            </div>

            {/* Articles Table Card */}
            <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter">Content Repository</CardTitle>
                            <CardDescription className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60 mt-1">
                                {filteredArticles.length} matching articles identified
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
                                    ) : filteredArticles.map((article) => (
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
                                                        <DropdownMenuItem onClick={() => router.push(`/admin/article/edit?id=${article.id}`)} className="rounded-xl font-bold cursor-pointer py-3 gap-3">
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
                                    ))}
                                </AnimatePresence>
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>

            {/* Empty State Enhancement */}
            {!isLoading && filteredArticles.length === 0 && (
                <div className="flex flex-col items-center justify-center py-20 bg-muted/10 rounded-[2.5rem] border border-dashed border-border/50">
                    <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center text-muted-foreground mb-4">
                        <FileText size={32} />
                    </div>
                    <p className="text-muted-foreground font-black uppercase tracking-widest text-xs">No manuscripts matching criteria</p>
                </div>
            )}
        </motion.div>
    );
}
