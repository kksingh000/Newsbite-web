'use client';

import React, { useEffect, useState } from 'react';
import {
  Newspaper,
  Vote,
  Layers,
  FileText,
  TrendingUp,
  TrendingDown,
  Minus,
  Activity,
  LineChart as LineChartIcon,
  BarChart3,
  Zap,
  Users,
  Eye,
  Heart,
  Clock,
  Target,
  Award,
  RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Badge } from "@/components/ui/badge";
import dynamic from 'next/dynamic';
import { ChartData } from 'chart.js';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

// Lazy load the chart component
const InsightsChart = dynamic(() => import('./_components/InsightsChart'), {
  loading: () => <div className="h-96 flex items-center justify-center text-muted-foreground animate-pulse">Loading Chart...</div>,
  ssr: false
});

interface TimeFrame {
  label: string;
  value: 'day' | 'week' | 'month';
}

interface AnalyticsData {
  overview: {
    totalContent: number;
    publishedContent: number;
    totalUsers: number;
    totalEngagement: number;
    periodGrowth: {
      content: number;
      users: number;
      engagement: number;
    };
  };
  content: {
    byType: {
      news: { total: number; published: number; current: number; growth: number; };
      articles: { total: number; published: number; views: number; likes: number; current: number; growth: number; };
      polls: { total: number; active: number; votes: number; current: number; growth: number; };
    };
    byCategory: Array<{ name: string; count: number; views: number; engagement: number; }>;
    topPerforming: Array<{ id: string; title: string; type: string; category: string; engagement: number; created_at: string; }>;
    publishingTrend: {
      labels: string[];
      news: number[];
      articles: number[];
    };
  };
  users: {
    total: number;
    newUsers: number;
    growth: number;
    registrationTrend: {
      labels: string[];
      data: number[];
    };
  };
  engagement: {
    avgViewsPerContent: number;
    avgLikesPerArticle: number;
    avgVotesPerPoll: number;
    engagementRate: number;
    topCategories: string[];
  };
  metrics: {
    contentVelocity: number;
    publishRate: number;
    userGrowthRate: number;
    engagementScore: number;
    categoryDiversity: number;
  };
  insights: {
    peakPublishingHour: number;
    mostActiveDay: string;
    fastestGrowingCategory: string;
    contentGaps: string[];
  };
}

const timeFrames: TimeFrame[] = [
  { label: 'Today', value: 'day' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
];

const AdminInsights = () => {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<TimeFrame>(timeFrames[1]);
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [trendData, setTrendData] = useState<ChartData<'line'>>({
    labels: [],
    datasets: [],
  });
  const [userTrendData, setUserTrendData] = useState<ChartData<'line'>>({
    labels: [],
    datasets: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchInsightsData = async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await api.get(`/analytics/insights?timeframe=${selectedTimeFrame.value}`);
      const analyticsData: AnalyticsData = response.data;

      setData(analyticsData);

      // Publishing trend chart
      setTrendData({
        labels: analyticsData.content.publishingTrend.labels,
        datasets: [
          {
            label: 'Articles',
            data: analyticsData.content.publishingTrend.articles,
            borderColor: '#e11d48',
            backgroundColor: 'rgba(225, 29, 72, 0.1)',
            tension: 0.4,
            borderWidth: 3,
            pointStyle: 'circle',
            pointRadius: 5,
            pointHoverRadius: 7,
            fill: true,
          },
          {
            label: 'News',
            data: analyticsData.content.publishingTrend.news,
            borderColor: '#0f172a',
            backgroundColor: 'rgba(15, 23, 42, 0.05)',
            tension: 0.4,
            borderWidth: 3,
            pointStyle: 'circle',
            pointRadius: 5,
            pointHoverRadius: 7,
            fill: true,
          }
        ],
      });

      // User growth chart
      setUserTrendData({
        labels: analyticsData.users.registrationTrend.labels,
        datasets: [
          {
            label: 'New Users',
            data: analyticsData.users.registrationTrend.data,
            borderColor: '#8b5cf6',
            backgroundColor: 'rgba(139, 92, 246, 0.1)',
            tension: 0.4,
            borderWidth: 3,
            pointStyle: 'circle',
            pointRadius: 5,
            pointHoverRadius: 7,
            fill: true,
          }
        ],
      });

    } catch (err: any) {
      const errorMsg = err.response?.data?.error || err.message || 'Failed to load analytics';
      setError(errorMsg);
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInsightsData();
  }, [selectedTimeFrame]);

  const getGrowthIcon = (growth: number) => {
    if (growth > 0) return <TrendingUp size={14} className="text-green-500" />;
    if (growth < 0) return <TrendingDown size={14} className="text-red-500" />;
    return <Minus size={14} className="text-muted-foreground" />;
  };

  const getGrowthColor = (growth: number) => {
    if (growth > 0) return 'text-green-500 border-green-500/20 bg-green-500/10';
    if (growth < 0) return 'text-red-500 border-red-500/20 bg-red-500/10';
    return 'text-muted-foreground border-border/20 bg-muted/10';
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="w-16 h-16 rounded-[2rem] border-4 border-accent border-t-transparent animate-spin" />
        <p className="font-bold text-muted-foreground animate-pulse uppercase tracking-[0.2em] text-xs">Aggregating Insights</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center">
          <Activity size={40} className="text-destructive" />
        </div>
        <div className="text-center">
          <h3 className="text-2xl font-black tracking-tighter mb-2">Analytics Unavailable</h3>
          <p className="text-muted-foreground mb-6">{error || 'Failed to load insights'}</p>
          <Button onClick={() => fetchInsightsData()} className="rounded-2xl">
            <RefreshCw size={16} className="mr-2" />
            Retry
          </Button>
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 selection:bg-accent selection:text-accent-foreground pb-20"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Analytics Dashboard</h1>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <BarChart3 size={14} className="text-accent" />
            Real-Time Performance Metrics & Business Intelligence
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 p-1.5 bg-muted/50 rounded-2xl border border-border/50 shadow-sm">
            {timeFrames.map((tf) => (
              <Button
                key={tf.value}
                onClick={() => setSelectedTimeFrame(tf)}
                variant={selectedTimeFrame.value === tf.value ? "default" : "ghost"}
                className={cn(
                  "h-10 px-6 rounded-xl font-bold transition-all",
                  selectedTimeFrame.value === tf.value ? "bg-background text-accent shadow-sm" : "text-muted-foreground"
                )}
              >
                {tf.label}
              </Button>
            ))}
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => fetchInsightsData()}
            className="h-10 w-10 rounded-xl"
          >
            <RefreshCw size={16} />
          </Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {[
          {
            label: 'Total Content',
            value: data.overview.totalContent,
            sub: `${data.overview.publishedContent} Published`,
            icon: FileText,
            color: 'text-blue-500',
            growth: data.overview.periodGrowth.content
          },
          {
            label: 'News Items',
            value: data.content.byType.news.current,
            sub: `${data.content.byType.news.published} Live`,
            icon: Newspaper,
            color: 'text-indigo-500',
            growth: data.content.byType.news.growth
          },
          {
            label: 'Articles',
            value: data.content.byType.articles.current,
            sub: `${data.content.byType.articles.views.toLocaleString()} Views`,
            icon: FileText,
            color: 'text-rose-500',
            growth: data.content.byType.articles.growth
          },
          {
            label: 'Total Users',
            value: data.users.total,
            sub: `+${data.users.newUsers} This Period`,
            icon: Users,
            color: 'text-purple-500',
            growth: data.users.growth
          },
          {
            label: 'Engagement',
            value: data.overview.totalEngagement,
            sub: `${data.content.byType.polls.votes} Poll Votes`,
            icon: Heart,
            color: 'text-pink-500',
            growth: data.overview.periodGrowth.engagement
          },
        ].map((s, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md overflow-hidden hover:border-accent/30 transition-all duration-500 group shadow-sm">
              <CardContent className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div className={cn("p-3 rounded-2xl bg-muted group-hover:bg-accent/10 group-hover:text-accent transition-colors", s.color)}>
                    <s.icon size={20} />
                  </div>
                  <Badge variant="outline" className={cn("text-[10px] font-black tracking-widest uppercase border flex items-center gap-1", getGrowthColor(s.growth))}>
                    {getGrowthIcon(s.growth)}
                    {s.growth > 0 ? '+' : ''}{s.growth}%
                  </Badge>
                </div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">{s.label}</p>
                <h3 className="text-3xl font-black tracking-tighter text-foreground">{s.value.toLocaleString()}</h3>
                <p className="text-[10px] font-bold text-accent uppercase tracking-widest mt-2">{s.sub}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Publishing Trend */}
        <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
          <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black tracking-tighter">Publishing Velocity</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Content creation trends over time</CardDescription>
              </div>
              <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                <LineChartIcon size={20} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-10">
            <InsightsChart trendData={trendData} />
          </CardContent>
        </Card>

        {/* User Growth */}
        <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
          <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black tracking-tighter">User Acquisition</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">New user registrations</CardDescription>
              </div>
              <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                <Users size={20} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-10">
            <InsightsChart trendData={userTrendData} />
          </CardContent>
        </Card>
      </div>

      {/* Content Analysis Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Top Performing Content */}
        <Card className="lg:col-span-2 rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
          <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black tracking-tighter">Top Performing Content</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Ranked by engagement score</CardDescription>
              </div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500">
                <Award size={20} />
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted/30">
                  <TableRow className="hover:bg-transparent border-border/50">
                    <TableHead className="w-12 pl-8 text-[11px] font-black uppercase tracking-widest py-6">#</TableHead>
                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Title</TableHead>
                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Type</TableHead>
                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Category</TableHead>
                    <TableHead className="pr-8 text-right text-[11px] font-black uppercase tracking-widest py-6">Score</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <AnimatePresence>
                    {data.content.topPerforming.length === 0 ? (
                      <TableRow>
                        <TableCell colSpan={5} className="py-20 text-center text-muted-foreground italic">
                          No content in this period
                        </TableCell>
                      </TableRow>
                    ) : (
                      data.content.topPerforming.map((item, index) => (
                        <motion.tr
                          key={item.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="group border-border/50 hover:bg-muted/30 transition-colors"
                        >
                          <TableCell className="pl-8 py-6">
                            <div className={cn(
                              "w-8 h-8 rounded-full flex items-center justify-center font-black text-xs",
                              index === 0 ? "bg-amber-500 text-white" :
                                index === 1 ? "bg-gray-400 text-white" :
                                  index === 2 ? "bg-orange-600 text-white" :
                                    "bg-muted text-muted-foreground"
                            )}>
                              {index + 1}
                            </div>
                          </TableCell>
                          <TableCell className="py-6">
                            <p className="font-bold text-foreground group-hover:text-accent transition-colors line-clamp-1 max-w-md">
                              {item.title}
                            </p>
                          </TableCell>
                          <TableCell className="py-6">
                            <Badge variant="outline" className="rounded-lg font-bold border-border/50 bg-background/50 px-2.5 py-1 capitalize">
                              {item.type}
                            </Badge>
                          </TableCell>
                          <TableCell className="py-6">
                            <span className="text-sm font-medium text-muted-foreground">{item.category || 'N/A'}</span>
                          </TableCell>
                          <TableCell className="pr-8 py-6 text-right">
                            <div className="flex items-center justify-end gap-2">
                              <Eye size={14} className="text-muted-foreground" />
                              <span className="font-black text-lg">{item.engagement}</span>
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

        {/* Category Distribution & Metrics */}
        <div className="space-y-6">
          {/* Category Distribution */}
          <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md shadow-sm">
            <CardHeader className="p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Layers size={16} />
                Category Distribution
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-4">
              {data.content.byCategory.length === 0 ? (
                <p className="text-sm text-muted-foreground italic text-center py-4">No category data</p>
              ) : (
                data.content.byCategory.slice(0, 5).map((cat, i) => (
                  <div key={i} className="space-y-2">
                    <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                      <span className="truncate">{cat.name}</span>
                      <span>{cat.count} items</span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(cat.count / data.content.byCategory[0].count) * 100}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-accent to-purple-600"
                      />
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Performance Metrics */}
          <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md shadow-sm">
            <CardHeader className="p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <Target size={16} />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-6">
              {[
                { label: 'Content Velocity', val: Math.min(100, data.metrics.contentVelocity * 10), unit: '/day', color: 'bg-blue-500' },
                { label: 'Publish Rate', val: data.metrics.publishRate, unit: '%', color: 'bg-green-500' },
                { label: 'Engagement Score', val: data.metrics.engagementScore, unit: '/100', color: 'bg-purple-500' },
                { label: 'Category Diversity', val: data.metrics.categoryDiversity, unit: '%', color: 'bg-amber-500' },
              ].map((metric, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span>{metric.label}</span>
                    <span className="text-lg font-black">{metric.val}{metric.unit}</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${metric.val}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className={cn("h-full rounded-full", metric.color)}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Insights Card */}
          <div className="p-8 rounded-[2rem] bg-gradient-to-br from-accent to-accent/80 text-accent-foreground shadow-xl shadow-accent/20 relative overflow-hidden group">
            <div className="relative z-10 space-y-4">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={20} className="animate-pulse" />
                <h4 className="text-xl font-black tracking-tighter">Smart Insights</h4>
              </div>
              <div className="space-y-3 text-sm font-bold">
                <div className="flex items-start gap-2">
                  <Clock size={14} className="mt-0.5 flex-shrink-0" />
                  <span>Peak publishing: {data.insights.peakPublishingHour}:00</span>
                </div>
                <div className="flex items-start gap-2">
                  <Activity size={14} className="mt-0.5 flex-shrink-0" />
                  <span>Most active: {data.insights.mostActiveDay}</span>
                </div>
                <div className="flex items-start gap-2">
                  <TrendingUp size={14} className="mt-0.5 flex-shrink-0" />
                  <span>Top category: {data.insights.fastestGrowingCategory}</span>
                </div>
              </div>
            </div>
            <Activity className="absolute bottom-[-20%] right-[-10%] w-32 h-32 opacity-10 group-hover:scale-110 transition-transform duration-700" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}

export default AdminInsights;