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
    ChevronRight,
    Users,
    Server
} from 'lucide-react';
import Link from 'next/link';
import { getDashboardStatsAction, DashboardData } from '@/actions/admin.actions';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from '@/components/ui/button';

const AdminPanel = () => {
    const [data, setData] = useState<DashboardData | null>(null);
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

                setData(res.data);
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
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                    {[1, 2, 3, 4, 5].map(i => <Skeleton key={i} className="h-40 rounded-[2rem]" />)}
                </div>
                <Skeleton className="h-[400px] w-full rounded-[2.5rem]" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center py-20 px-6 bg-destructive/5 rounded-[3rem] border-2 border-dashed border-destructive/20 max-w-2xl mx-auto mt-10">
                <div className="w-20 h-20 bg-destructive/10 rounded-full flex items-center justify-center mb-6 animate-bounce">
                    <AlertCircle className="text-destructive" size={40} />
                </div>
                <h3 className="text-3xl font-heading font-black tracking-tighter text-foreground mb-4">
                    Connection Interrupted
                </h3>
                <p className="text-muted-foreground text-center font-medium mb-8 max-w-md">
                    {error}. The central nervous system of Newsbite is momentarily unreachable.
                </p>
                <Button onClick={() => window.location.reload()} className="h-14 px-10 rounded-2xl bg-destructive text-white hover:bg-destructive/90 font-black uppercase tracking-widest text-sm shadow-xl shadow-destructive/20 transition-all hover:scale-105">
                    Retry Connection
                </Button>
            </div>
        );
    }

    const StatCard = ({ title, value, icon: Icon, href, color, subtitle }: any) => (
        <motion.div variants={item}>
            <Link href={href} className="group block h-full">
                <Card className="relative overflow-hidden border-border/50 bg-card/40 backdrop-blur-xl hover:bg-card/60 hover:border-accent/20 hover:shadow-2xl hover:shadow-accent/5 transition-all duration-500 rounded-[2rem] h-full group">
                    <div className={`absolute top-0 right-0 w-40 h-40 -mr-10 -mt-10 opacity-[0.03] group-hover:opacity-10 rounded-full scale-150 transition-all duration-700 group-hover:scale-[2.5] ${color}`} />

                    <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
                        <div className={`p-3 rounded-2xl bg-muted/50 text-muted-foreground group-hover:bg-accent group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-accent/20`}>
                            <Icon size={20} />
                        </div>
                        <div className="p-2 rounded-lg bg-transparent text-muted-foreground/30 group-hover:text-accent transition-all -translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0">
                            <ArrowUpRight size={20} />
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-4 pt-4">
                        <div>
                            <p className="text-4xl font-heading font-black tracking-tighter text-foreground group-hover:text-foreground/90 transition-colors">
                                {value.toLocaleString()}
                            </p>
                            <p className="text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground mt-2 group-hover:text-accent/80 transition-colors">
                                {title}
                            </p>
                        </div>

                        {subtitle && (
                            <div className="pt-4 border-t border-border/10 flex items-center gap-2">
                                <TrendingUp size={12} className="text-green-500" />
                                <span className="text-xs font-medium text-muted-foreground/80">
                                    {subtitle}
                                </span>
                            </div>
                        )}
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
            className="space-y-10 pb-20"
        >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-green-500 flex items-center gap-2">
                            {data?.systemStatus || 'System Operational'}
                        </span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-foreground">
                        Operations <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-600">Overview</span>
                    </h1>
                    <p className="text-lg text-muted-foreground font-medium mt-3 max-w-2xl text-balance">
                        Real-time overview of the Newsbite ecosystem. Track growth, engagement, and system health from a single command center.
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border/50 text-xs font-bold text-muted-foreground">
                        <Server size={14} />
                        <span>v2.4.0-stable</span>
                    </div>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                <StatCard
                    title="Total Users"
                    value={data?.counts.users || 0}
                    icon={Users}
                    href="/admin/users"
                    color="bg-indigo-500"
                    subtitle="Registered Accounts"
                />
                <StatCard
                    title="News Feeds"
                    value={data?.counts.news || 0}
                    icon={Newspaper}
                    href="/admin/news"
                    color="bg-blue-500"
                    subtitle="Live Cycles"
                />
                <StatCard
                    title="Articles"
                    value={data?.counts.articles || 0}
                    icon={FileText}
                    href="/admin/article"
                    color="bg-orange-500"
                    subtitle="Long-form Content"
                />
                <StatCard
                    title="Active Polls"
                    value={data?.counts.polls || 0}
                    icon={Vote}
                    href="/admin/polls"
                    color="bg-purple-500"
                    subtitle="User Engagement"
                />
                <StatCard
                    title="Categories"
                    value={data?.counts.categories || 0}
                    icon={Layers}
                    href="/admin/categories"
                    color="bg-emerald-500"
                    subtitle="Topics Defined"
                />
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Recent Activity Stream */}
                <motion.div variants={item} className="xl:col-span-2">
                    <Card className="rounded-[2.5rem] border-border/50 bg-card/40 backdrop-blur-xl h-full shadow-2xl shadow-black/5 overflow-hidden">
                        <CardHeader className="border-b border-border/10 pb-8 pt-8 px-8 flex flex-row items-center justify-between">
                            <div className="space-y-1">
                                <CardTitle className="text-2xl font-heading font-black tracking-tighter flex items-center gap-3">
                                    <div className="p-2.5 rounded-xl bg-accent/10 text-accent">
                                        <Activity size={24} />
                                    </div>
                                    Live Activity Feed
                                </CardTitle>
                                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">
                                    Real-time system events
                                </p>
                            </div>
                        </CardHeader>
                        <CardContent className="p-0">
                            <div className="divide-y divide-border/5">
                                {data?.recentActivity && data.recentActivity.length > 0 ? (
                                    data.recentActivity.map((activity, index) => {
                                        const getActivityLink = () => {
                                            switch (activity.type) {
                                                case 'news':
                                                    return `/admin/news?editId=${activity.id}`;
                                                case 'article':
                                                    return `/admin/article?editId=${activity.id}`;
                                                case 'poll':
                                                    return `/admin/polls?editId=${activity.id}`;
                                                default:
                                                    return '#';
                                            }
                                        };

                                        return (
                                            <Link
                                                key={activity.id || index}
                                                href={getActivityLink()}
                                                className="flex items-center justify-between p-6 px-8 hover:bg-muted/40 transition-colors group cursor-pointer"
                                            >
                                                <div className="flex items-center gap-6">
                                                    <div className="relative">
                                                        <div className={
                                                            `p-4 rounded-[1.2rem] transition-transform duration-500 group-hover:scale-110 shadow-lg ` +
                                                            (activity.type === 'news' ? 'bg-blue-500/10 text-blue-500 shadow-blue-500/10' :
                                                                activity.type === 'article' ? 'bg-orange-500/10 text-orange-500 shadow-orange-500/10' :
                                                                    'bg-purple-500/10 text-purple-500 shadow-purple-500/10')
                                                        }>
                                                            {activity.type === 'news' && <Newspaper size={20} />}
                                                            {activity.type === 'poll' && <Vote size={20} />}
                                                            {activity.type === 'article' && <FileText size={20} />}
                                                        </div>
                                                        {index === 0 && (
                                                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full border-2 border-card animate-ping" />
                                                        )}
                                                    </div>
                                                    <div className="flex flex-col gap-1">
                                                        <div className="flex items-center gap-2 mb-0.5">
                                                            <span className={
                                                                `text-[9px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full border ` +
                                                                (activity.type === 'news' ? 'text-blue-500 border-blue-500/20 bg-blue-500/5' :
                                                                    activity.type === 'article' ? 'text-orange-500 border-orange-500/20 bg-orange-500/5' :
                                                                        'text-purple-500 border-purple-500/20 bg-purple-500/5')
                                                            }>
                                                                New {activity.type}
                                                            </span>
                                                            <span className="text-[10px] text-muted-foreground font-bold">
                                                                {new Date(activity.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                            </span>
                                                        </div>
                                                        <p className="font-bold text-base leading-snug group-hover:text-accent transition-colors line-clamp-1 max-w-md">
                                                            {activity.title}
                                                        </p>
                                                        {activity.category && (
                                                            <span className="text-xs text-muted-foreground flex items-center gap-1">
                                                                in <span className="font-semibold text-foreground">{activity.category}</span>
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                                <div className="opacity-0 group-hover:opacity-100 transition-all transform translate-x-4 group-hover:translate-x-0">
                                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-full hover:bg-accent/10 hover:text-accent">
                                                        <ChevronRight size={20} />
                                                    </Button>
                                                </div>
                                            </Link>
                                        );
                                    })
                                ) : (
                                    <div className="p-10 text-center text-muted-foreground italic">
                                        No recent activity detected. Connect the ignition.
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Quick Actions / Status */}
                <motion.div variants={item} className="space-y-8">
                    <Card className="rounded-[2.5rem] border-primary/20 bg-gradient-to-br from-primary to-primary/80 text-primary-foreground shadow-2xl shadow-primary/30 p-10 overflow-hidden relative group">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 -mr-20 -mt-20 rounded-full scale-150 blur-3xl transition-transform duration-1000 group-hover:scale-[1.7]" />
                        <div className="relative z-10 space-y-8">
                            <div className="p-4 bg-white/15 rounded-[1.5rem] w-fit backdrop-blur-sm border border-white/10">
                                <TrendingUp size={28} />
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-3xl font-heading font-black tracking-tighter">Growth Engine</h3>
                                <p className="text-primary-foreground/80 font-medium leading-relaxed">
                                    Your platform has processed {((data?.counts.news || 0) + (data?.counts.articles || 0)).toLocaleString()} total content pieces. Keep the momentum going.
                                </p>
                            </div>
                            <Button className="w-full h-14 rounded-2xl bg-white text-primary hover:bg-white/90 font-black uppercase tracking-widest text-xs shadow-lg shadow-black/10 hover:shadow-xl hover:translate-y-[-2px] transition-all">
                                Launch Creator Studio
                            </Button>
                        </div>
                    </Card>

                    <Card className="rounded-[2.5rem] border-border/50 bg-card/40 backdrop-blur-xl p-8">
                        <h4 className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-6 pl-2">Quick Navigation</h4>
                        <div className="space-y-4">
                            {[
                                { name: "Analytics Report", icon: Activity, desc: "Traffic & Usage" },
                                { name: "User Management", icon: Users, desc: "Permissions & Roles" },
                                { name: "System Logs", icon: FileText, desc: "Errors & Warnings" }
                            ].map((link, i) => (
                                <Link key={i} href="#" className="flex items-center justify-between group p-4 rounded-2xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2.5 rounded-xl bg-muted text-muted-foreground group-hover:bg-accent group-hover:text-white transition-colors">
                                            <link.icon size={18} />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm text-foreground">{link.name}</p>
                                            <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{link.desc}</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-muted-foreground group-hover:text-foreground transition-transform group-hover:translate-x-1" />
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
