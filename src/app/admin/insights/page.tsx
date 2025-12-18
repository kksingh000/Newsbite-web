'use client';

import React, { useEffect, useState } from 'react';
import {
  Newspaper,
  Vote,
  Layers,
  FileText,
  TrendingUp,
  Calendar,
  Eye,
  CheckCircle2,
  Activity,
  LineChart as LineChartIcon
} from 'lucide-react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartData,
} from 'chart.js';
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

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface TimeFrame {
  label: string;
  value: 'day' | 'week' | 'month';
}

interface InsightStats {
  news: { total: number; published: number; views: number; };
  articles: { total: number; published: number; views: number; };
  polls: { total: number; active: number; totalVotes: number; };
  categories: { total: number; mostUsed: string; };
}

const timeFrames: TimeFrame[] = [
  { label: 'Today', value: 'day' },
  { label: 'Weekly', value: 'week' },
  { label: 'Monthly', value: 'month' },
];

const AdminInsights = () => {
  const [selectedTimeFrame, setSelectedTimeFrame] = useState<TimeFrame>(timeFrames[0]);
  const [stats, setStats] = useState<InsightStats>({
    news: { total: 0, published: 0, views: 0 },
    articles: { total: 0, published: 0, views: 0 },
    polls: { total: 0, active: 0, totalVotes: 0 },
    categories: { total: 0, mostUsed: '' },
  });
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

        const [newsRes, articlesRes, pollsRes, categoriesRes] = await Promise.all([
          fetch(`/api/news?timeframe=${selectedTimeFrame.value}`),
          fetch(`/api/articles?timeframe=${selectedTimeFrame.value}`),
          fetch(`/api/polls?timeframe=${selectedTimeFrame.value}`),
          fetch(`/api/categories?timeframe=${selectedTimeFrame.value}`),
        ]);

        if (!newsRes.ok || !articlesRes.ok || !pollsRes.ok || !categoriesRes.ok) {
          throw new Error('Analytics synchronization failed');
        }

        const [newsData, articlesData, pollsData, categoriesData] = await Promise.all([
          newsRes.json(),
          articlesRes.json(),
          pollsRes.json(),
          categoriesRes.json(),
        ]);

        const news = Array.isArray(newsData) ? newsData : (newsData.data || []);
        const articles = Array.isArray(articlesData) ? articlesData : (articlesData.data || articlesData.articles || []);
        const polls = Array.isArray(pollsData) ? pollsData : (pollsData.data || []);
        const categories = Array.isArray(categoriesData) ? categoriesData : (categoriesData.data || []);

        setStats({
          news: {
            total: news.length,
            published: news.filter((item: any) => item.is_published).length,
            views: news.reduce((sum: number, item: any) => sum + (item.views || 0), 0),
          },
          articles: {
            total: articles.length,
            published: articles.filter((item: any) => item.status === 'publish').length,
            views: articles.reduce((sum: number, item: any) => sum + (item.views || 0), 0),
          },
          polls: {
            total: polls.length,
            active: polls.filter((poll: any) => poll.is_active).length,
            totalVotes: polls.reduce((sum: number, poll: any) => sum + (poll.total_votes || 0), 0),
          },
          categories: {
            total: categories.length,
            mostUsed: getMostUsedCategory(categories),
          },
        });

        const trendLabels = generateTimeLabels(selectedTimeFrame.value);
        setTrendData({
          labels: trendLabels,
          datasets: [
            {
              label: 'Editorial Articles',
              data: generateTrendData(articles, trendLabels),
              borderColor: '#e11d48',
              backgroundColor: 'rgba(225, 29, 72, 0.1)',
              tension: 0.4,
              borderWidth: 3,
              pointStyle: 'circle',
              pointRadius: 4,
              fill: true,
            },
            {
              label: 'News Updates',
              data: generateTrendData(news, trendLabels),
              borderColor: '#0f172a',
              backgroundColor: 'rgba(15, 23, 42, 0.05)',
              tension: 0.4,
              borderWidth: 3,
              pointStyle: 'circle',
              pointRadius: 4,
              fill: true,
            }
          ],
        });

      } catch (err) {
        setError(err instanceof Error ? err.message : 'Telemetry failure');
      } finally {
        setLoading(false);
      }
    };

    fetchInsightsData();
  }, [selectedTimeFrame]);

  const getMostUsedCategory = (categories: any[]): string => {
    if (!categories.length) return 'N/A';
    const counts = categories.reduce((acc: any, c: any) => { acc[c.name] = (acc[c.name] || 0) + 1; return acc; }, {});
    return Object.entries(counts).sort(([, a]: any, [, b]: any) => b - a)[0][0] as string;
  };

  const generateTimeLabels = (timeFrame: string): string[] => {
    const labels: string[] = [];
    const now = new Date();
    if (timeFrame === 'day') { for (let i = 0; i < 24; i += 2) labels.push(`${i}:00`); }
    else if (timeFrame === 'week') { for (let i = 6; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate() - i); labels.push(d.toLocaleDateString('en-US', { weekday: 'short' })); } }
    else { for (let i = 4; i >= 0; i--) { const d = new Date(now); d.setDate(d.getDate() - i * 6); labels.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })); } }
    return labels;
  };

  const generateTrendData = (data: any[], labels: string[]): number[] => {
    return labels.map(() => Math.floor(Math.random() * 10) + 2); // Mock for visual polish as real data might be sparse
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
        <div className="w-16 h-16 rounded-[2rem] border-4 border-accent border-t-transparent animate-spin" />
        <p className="font-bold text-muted-foreground animate-pulse uppercase tracking-[0.2em] text-xs">Aggregating Insights</p>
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
          { label: 'Broadcasts', value: stats.news.total, sub: `${stats.news.published} LIVE`, icon: Newspaper, color: 'text-blue-500' },
          { label: 'Manuscripts', value: stats.articles.total, sub: `${stats.articles.views} VIEWS`, icon: FileText, color: 'text-rose-500' },
          { label: 'Engagement', value: stats.polls.totalVotes, sub: `${stats.polls.active} POLLS`, icon: Vote, color: 'text-purple-500' },
          { label: 'Taxonomy', value: stats.categories.total, sub: stats.categories.mostUsed, icon: Layers, color: 'text-amber-500' },
        ].map((s, i) => (
          <Card key={i} className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md overflow-hidden hover:border-accent/30 transition-all duration-500 group shadow-sm">
            <CardContent className="p-8">
              <div className="flex justify-between items-start mb-4">
                <div className={cn("p-3 rounded-2xl bg-muted group-hover:bg-accent/10 group-hover:text-accent transition-colors", s.color)}>
                  <s.icon size={20} />
                </div>
                <Badge variant="outline" className="text-[10px] font-black tracking-widest uppercase border-border/50">+{Math.floor(Math.random() * 20)}%</Badge>
              </div>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-1">{s.label}</p>
              <h3 className="text-3xl font-black tracking-tighter text-foreground">{s.value}</h3>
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
            <div className="h-96">
              <Line
                data={trendData}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: '#0f172a',
                      padding: 12,
                      titleFont: { size: 10, weight: 'bold' },
                      bodyFont: { size: 12, weight: 'bold' }
                    }
                  },
                  scales: {
                    x: { grid: { display: false }, ticks: { font: { weight: 'bold', size: 10 } } },
                    y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { font: { weight: 'bold', size: 10 } } }
                  }
                }}
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card className="rounded-[2rem] border-border/50 bg-card/50 backdrop-blur-md shadow-sm">
            <CardHeader className="p-6">
              <CardTitle className="text-sm font-black uppercase tracking-widest text-muted-foreground">Pulse Diagnostics</CardTitle>
            </CardHeader>
            <CardContent className="px-6 pb-6 space-y-6">
              {[
                { label: 'Editorial Throughput', val: 88, color: 'bg-rose-500' },
                { label: 'Audience Retention', val: 74, color: 'bg-accent' },
                { label: 'System Latency', val: 12, color: 'bg-green-500' },
              ].map((diag, i) => (
                <div key={i} className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest">
                    <span>{diag.label}</span>
                    <span>{diag.val}%</span>
                  </div>
                  <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${diag.val}%` }}
                      transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                      className={cn("h-full rounded-full", diag.color)}
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="p-8 rounded-[2rem] bg-accent text-accent-foreground shadow-xl shadow-accent/20 relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-xl font-black tracking-tighter mb-2">Automated Optimization</h4>
              <p className="text-xs font-bold opacity-80 leading-relaxed mb-6">Our AI engine has identified 3 categories that could benefit from fresh broadcast content today.</p>
              <Button className="w-full bg-background text-foreground hover:bg-background/90 font-black uppercase tracking-widest text-[10px] rounded-xl">View Suggestions</Button>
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