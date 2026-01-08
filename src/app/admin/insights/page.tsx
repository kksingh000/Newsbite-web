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
  Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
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
  stats: {
    news: { total: number; published: number; growth: number; };
    articles: { total: number; published: number; growth: number; };
    polls: { total: number; active: number; totalVotes: number; growth: number; };
    categories: { total: number; mostUsed: string; };
  };
  timeSeries: {
    labels: string[];
    news: number[];
    articles: number[];
  };
  metrics: {
    contentThroughput: number;
    publishRate: number;
    pollEngagement: number;
  };
}

const timeFrames: TimeFrame[] = [
  { label: 'Today', value: 'day' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
];

const AdminInsights = () => {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<TimeFrame>(timeFrames[1]); // Default to week
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [trendData, setTrendData] = useState<ChartData<'line'>>({
    labels: [],
    datasets: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchInsightsData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await api.get(`/analytics/insights?timeframe=${selectedTimeFrame.value}`);
        const analyticsData: AnalyticsData = response.data;

        setData(analyticsData);

        // Transform data for chart
        setTrendData({
          labels: analyticsData.timeSeries.labels,
          datasets: [
            {
              label: 'Editorial Articles',
              data: analyticsData.timeSeries.articles,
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
              label: 'News Updates',
              data: analyticsData.timeSeries.news,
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

      } catch (err: any) {
        const errorMsg = err.response?.data?.error || err.message || 'Failed to load analytics';
        setError(errorMsg);
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    };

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
          <Button onClick={() => window.location.reload()} className="rounded-2xl">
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
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Analytical Engine</h1>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <TrendingUp size={14} className="text-accent" />
            Performance Metrics & Trend Analysis
          </p>
        </div>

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
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          {
            label: 'Broadcasts',
            value: data.stats.news.total,
            sub: `${data.stats.news.published} LIVE`,
            icon: Newspaper,
            color: 'text-blue-500',
            growth: data.stats.news.growth
          },
          {
            label: 'Manuscripts',
            value: data.stats.articles.total,
            sub: `${data.stats.articles.published} PUBLISHED`,
            icon: FileText,
            color: 'text-rose-500',
            growth: data.stats.articles.growth
          },
          {
            label: 'Engagement',
            value: data.stats.polls.totalVotes,
            sub: `${data.stats.polls.active} ACTIVE POLLS`,
            icon: Vote,
            color: 'text-purple-500',
            growth: data.stats.polls.growth
          },
          {
            label: 'Taxonomy',
            value: data.stats.categories.total,
            sub: data.stats.categories.mostUsed,
            icon: Layers,
            color: 'text-amber-500',
            growth: 0
          },
        ].map((s, i) => (
          <Card key={i} className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md overflow-hidden hover:border-accent/30 transition-all duration-500 group shadow-sm">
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
        ))}
      </div>

      {/* Main Analysis Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <Card className="lg:col-span-2 rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
          <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl font-black tracking-tighter">Content Velocity</CardTitle>
                <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Production trends across editorial channels</CardDescription>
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

        <div className="space-y-6">
          <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md shadow-sm">
            <CardHeader className="p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                <BarChart3 size={16} />
                Performance Metrics
              </CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-6">
              {[
                { label: 'Content Throughput', val: data.metrics.contentThroughput, color: 'bg-rose-500', desc: 'Recent vs Total' },
                { label: 'Publish Rate', val: data.metrics.publishRate, color: 'bg-accent', desc: 'Published vs Draft' },
                { label: 'Poll Engagement', val: data.metrics.pollEngagement, color: 'bg-green-500', desc: 'Votes per Poll' },
              ].map((metric, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <div>
                      <span className="block">{metric.label}</span>
                      <span className="text-muted-foreground font-medium">{metric.desc}</span>
                    </div>
                    <span className="text-lg font-black">{metric.val}%</span>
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

          <div className="p-8 rounded-[2rem] bg-gradient-to-br from-accent to-accent/80 text-accent-foreground shadow-xl shadow-accent/20 relative overflow-hidden group">
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-3">
                <Zap size={20} className="animate-pulse" />
                <h4 className="text-xl font-black tracking-tighter">Real-Time Data</h4>
              </div>
              <p className="text-xs font-bold opacity-90 leading-relaxed mb-6">
                All metrics are calculated from live database queries and updated every 5 minutes for optimal performance.
              </p>
              <div className="grid grid-cols-2 gap-3 text-xs font-bold">
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                  <div className="text-[10px] opacity-80 uppercase tracking-widest mb-1">Cache TTL</div>
                  <div className="text-lg font-black">5 min</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3 backdrop-blur-sm">
                  <div className="text-[10px] opacity-80 uppercase tracking-widest mb-1">Data Points</div>
                  <div className="text-lg font-black">{data.timeSeries.labels.length}</div>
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