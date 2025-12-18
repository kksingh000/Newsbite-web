'use client';

import React, { useEffect, useState } from 'react';
import {
    Newspaper,
    Layers,
    Vote,
    FileText,
    TrendingUp,
    ArrowUpRight,
    Clock,
    Activity,
    AlertCircle,
    ChevronRight
} from 'lucide-react';
import Link from 'next/link';
import { getDashboardStatsAction } from '@/actions/admin.actions';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from '@/components/ui/button';

interface DashboardStats {
    totalNews: number;
    totalCategories: number;
    activePolls: number;
    totalArticles: number;
}

interface RecentActivity {
    type: 'news' | 'poll' | 'category' | 'article';
    title: string;
    timestamp: string;
}

const AdminPanel = () => {
    const [stats, setStats] = useState<DashboardStats>({
        totalNews: 0,
        totalCategories: 0,
        activePolls: 0,
        totalArticles: 0,
    });
    const [recentActivity, setRecentActivity] = useState<RecentActivity[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            setLoading(true);
            setError(null);

            try {
                const res = await getDashboardStatsAction();

                if (!res.success) {
                    setError(res.error || 'Failed to load stats');
                    setLoading(false);
                    return;
                }

                const { news, categories, polls, articles } = res.data;

                setStats({
                    totalNews: news.length,
                    totalCategories: categories.length,
                    activePolls: polls.filter((poll: any) => poll.is_active).length,
                    totalArticles: articles.length,
                });

                const activities: RecentActivity[] = [
                    ...news.slice(0, 3).map((item: any) => ({
                        type: 'news' as const,
                        title: item.title,
                        timestamp: item.created_at,
                    })),
                    ...polls.slice(0, 3).map((item: any) => ({
                        type: 'poll' as const,
                        title: item.question,
                        timestamp: item.created_at,
                    })),
                    ...categories.slice(0, 3).map((item: any) => ({
                        type: 'category' as const,
                        title: item.name,
                        timestamp: item.created_at,
                    })),
                    ...articles.slice(0, 3).map((item: any) => ({
                        type: 'article' as const,
                        title: item.title,
                        timestamp: item.created_at,
                    })),
                ];

                activities.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
                setRecentActivity(activities.slice(0, 6));
                setLoading(false);
            } catch (err) {
                setError("An unexpected error occurred while fetching data.");
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    if (loading) {
        return (
            <div className="space-y-8 animate-in fade-in duration-500">
                <div className="flex flex-col gap-2">
                    <Skeleton className="h-10 w-64 rounded-xl" />
                    <Skeleton className="h-4 w-48 rounded-lg" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => <Skeleton key={i} className="h-32 rounded-3xl" />)}
                </div>
                <Skeleton className="h-[400px] w-full rounded-3xl" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-6 bg-destructive/5 rounded-3xl border-2 border-dashed border-destructive/20 max-w-2xl mx-auto">
                <div className="w-16 h-16 bg-destructive/10 rounded-full flex items-center justify-center mb-6">
                    <AlertCircle className="text-destructive" size={32} />
                </div>
                <h3 className="text-2xl font-heading font-black tracking-tighter text-foreground mb-2">
                    Something went wrong
                </h3>
                <p className="text-muted-foreground text-center font-medium mb-8">
                    {error}
                </p>
                <Button onClick={() => window.location.reload()} className="h-12 px-8 rounded-2xl bg-destructive text-white hover:bg-destructive/90 font-bold uppercase tracking-widest text-xs">
                    Try Again
                </Button>
            </div>
        );
    }

    const StatCard = ({ title, value, icon: Icon, href, color }: any) => (
        <motion.div variants={item}>
            <Link href={href} className="group block">
                <Card className="relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-xl hover:border-sidebar-accent hover:shadow-2xl transition-all duration-500 rounded-3xl group ">
                    <div className={`absolute top-0 right-0 w-32 h-32 -mr-8 -mt-8 opacity-5 rounded-full scale-150 transition-transform group-hover:scale-[2] ${color}`} />
                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <CardTitle className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
                            {title}
                        </CardTitle>
                        <div className={`p-2 rounded-xl bg-muted/50 text-foreground group-hover:bg-primary group-hover:text-white transition-all`}>
                            <Icon size={18} />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-end justify-between">
                            <div className="space-y-1">
                                <p className="text-3xl font-heading font-black tracking-tight">{value}</p>
                                <div className="flex items-center gap-1.5 text-[10px] font-bold text-accent">
                                    <TrendingUp size={12} />
                                    <span>Real-time tracking</span>
                                </div>
                            </div>
                            <div className="p-2 rounded-lg bg-muted text-muted-foreground group-hover:bg-accent/10 group-hover:text-accent transition-all opacity-0 group-hover:opacity-100 -translate-x-4 group-hover:translate-x-0">
                                <ArrowUpRight size={16} />
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </Link>
        </motion.div>
    );

    return (
        <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="space-y-12 pb-20"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-accent rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-accent flex items-center gap-2">
                            <Activity size={12} /> System Status: Operational
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tighter">
                        Dashboard <span className="text-accent underline decoration-4 decoration-accent/20">Overview</span>
                    </h1>
                    <p className="text-muted-foreground font-medium mt-2">Manage your news ecosystem and track engagement metrics.</p>
                </div>
            </div>

            {/* Summary Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total News" value={stats.totalNews} icon={Newspaper} href="/admin/news" color="bg-blue-500" />
                <StatCard title="Categories" value={stats.totalCategories} icon={Layers} href="/admin/categories" color="bg-green-500" />
                <StatCard title="Active Polls" value={stats.activePolls} icon={Vote} href="/admin/polls" color="bg-purple-500" />
                <StatCard title="Total Articles" value={stats.totalArticles} icon={FileText} href="/admin/article" color="bg-orange-500" />
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity List */}
                <motion.div variants={item} className="lg:col-span-2">
                    <Card className="rounded-3xl border-border/50 bg-card/50 backdrop-blur-xl h-full">
                        <CardHeader className="border-b border-border/10 pb-6">
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-xl font-heading font-black tracking-tighter flex items-center gap-3">
                                    <div className="p-2 rounded-xl bg-accent/10 text-accent">
                                        <Clock size={20} />
                                    </div>
                                    Recent Activity
                                </CardTitle>
                                <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-accent hover:underline">View History</Link>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-border/10">
                                {recentActivity.map((activity, index) => (
                                    <div key={index} className="flex items-center justify-between p-6 hover:bg-muted/30 transition-colors group">
                                        <div className="flex items-center gap-4">
                                            <div className="relative">
                                                <div className={`p-3 rounded-2xl bg-muted/50 text-foreground group-hover:scale-110 transition-transform`}>
                                                    {activity.type === 'news' && <Newspaper size={18} />}
                                                    {activity.type === 'poll' && <Vote size={18} />}
                                                    {activity.type === 'category' && <Layers size={18} />}
                                                    {activity.type === 'article' && <FileText size={18} />}
                                                </div>
                                                <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-background border-2 border-muted flex items-center justify-center">
                                                    <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                                                </div>
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm leading-tight mb-1 group-hover:text-accent transition-colors">{activity.title}</p>
                                                <div className="flex items-center gap-3 text-[10px] text-muted-foreground font-bold uppercase tracking-widest">
                                                    <span className="flex items-center gap-1">
                                                        <Activity size={10} /> {activity.type}
                                                    </span>
                                                    <span>•</span>
                                                    <span>{new Date(activity.timestamp).toLocaleDateString()}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Button variant="ghost" size="sm" className="rounded-xl h-9 px-4 font-bold text-xs uppercase tracking-widest">Manage</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Quick Info / Suggestions */}
                <motion.div variants={item} className="space-y-6">
                    <Card className="rounded-3xl border-primary/20 bg-primary text-primary-foreground shadow-2xl shadow-primary/20 p-8 overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 -mr-10 -mt-10 rounded-full scale-150 blur-2xl" />
                        <div className="relative z-10 space-y-6">
                            <div className="p-3 bg-white/10 rounded-2xl w-fit">
                                <TrendingUp size={24} />
                            </div>
                            <div>
                                <h3 className="text-2xl font-heading font-black tracking-tighter">Publishing Power</h3>
                                <p className="text-primary-foreground/80 font-medium mt-2">Your ecosystem is growing fast. Keep pushing verified stories to maintain top reader trust.</p>
                            </div>
                            <Button className="w-full h-12 rounded-2xl bg-white text-primary hover:bg-white/90 font-black uppercase tracking-widest text-xs">
                                Create New Post
                            </Button>
                        </div>
                    </Card>

                    <Card className="rounded-3xl border-border/50 bg-card/50 backdrop-blur-xl p-8">
                        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6">Quick Links</h4>
                        <div className="space-y-4">
                            {[
                                { name: "System Logs", icon: Activity },
                                { name: "User Roles", icon: FileText },
                                { name: "API Configs", icon: Layers }
                            ].map((link, i) => (
                                <Link key={i} href="#" className="flex items-center justify-between group">
                                    <div className="flex items-center gap-3 font-bold text-sm">
                                        <link.icon size={16} className="text-accent" />
                                        {link.name}
                                    </div>
                                    <ChevronRight size={14} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                                </Link>
                            ))}
                        </div>
                    </Card>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default AdminPanel;
