"use client"

import PollForm from "./_components/PollForm";
import PollList from "./_components/PollList";
import { motion } from 'framer-motion';
import { Fingerprint, Plus, Vote, BarChart3, RefreshCw, Loader2 } from 'lucide-react';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';

export default function PollsPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [metrics, setMetrics] = useState({ active: 0, totalVotes: 0 });
  const [isLoading, setIsLoading] = useState(true);

  // We can fetch metrics here, or let PollList handle it and lift state?
  // Let's fetch basic metrics here for the dashboard cards.
  const fetchMetrics = async () => {
    try {
      const response = await fetch('/api/polls');
      if (response.ok) {
        const data = await response.json();
        const active = data.filter((p: any) => p.is_active).length;
        const totalVotes = data.reduce((acc: number, p: any) => acc + (p.total_votes || 0), 0);
        setMetrics({ active, totalVotes });
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMetrics();
  }, [refreshKey]);

  const handleRefresh = () => {
    setRefreshKey(k => k + 1);
    fetchMetrics();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 selection:bg-accent selection:text-accent-foreground pb-20"
    >
      {/* Header Info */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Interaction Hub</h1>
          <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
            <Fingerprint size={14} className="text-accent" />
            Polls & Audience Sentiment Analysis
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={handleRefresh} className="h-12 w-12 rounded-2xl border border-border/50">
            <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
          </Button>
          <Button className="h-12 px-6 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-accent/20">
            <Plus size={18} />
            New Consensus
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-10 items-start">
        {/* Left: Poll Form */}
        <div className="xl:col-span-1">
          <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md sticky top-24">
            <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
              <CardTitle className="text-2xl font-black tracking-tighter">Draft Poll</CardTitle>
              <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                Initiate a new community survey
              </CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <PollForm onSuccess={handleRefresh} />
            </CardContent>
          </Card>
        </div>

        {/* Right: Poll List */}
        <div className="xl:col-span-2 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-card border border-border/50 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/10 flex items-center justify-center text-blue-500">
                <Vote size={24} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Active Surveys</p>
                <h4 className="text-xl font-black tracking-tight">{isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : `${metrics.active} Live`}</h4>
              </div>
            </div>
            <div className="p-6 rounded-3xl bg-card border border-border/50 flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/10 flex items-center justify-center text-purple-500">
                <BarChart3 size={24} />
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Total Engagement</p>
                <h4 className="text-xl font-black tracking-tight">{isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : `${metrics.totalVotes} Responses`}</h4>
              </div>
            </div>
          </div>

          <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
            <CardHeader className="p-8 border-b border-border/10">
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl font-black tracking-tighter uppercase tracking-widest text-xs text-muted-foreground text-foreground">Interactive Queue</CardTitle>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-[10px] font-black uppercase tracking-widest">Live Monitoring</span>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <div className="p-0">
                <PollList key={refreshKey} />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
}