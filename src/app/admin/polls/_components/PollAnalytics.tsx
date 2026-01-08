'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
    Cell
} from 'recharts';
import { Loader2 } from 'lucide-react';
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

interface AnalyticsData {
    total_votes: number;
    breakdown: { option: string; count: number }[];
    trend: { [date: string]: number };
}

interface PollAnalyticsProps {
    pollId: string | null;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    question: string;
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

export default function PollAnalytics({ pollId, open, onOpenChange, question }: PollAnalyticsProps) {
    const [data, setData] = useState<AnalyticsData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (open && pollId) {
            fetchAnalytics();
        }
    }, [open, pollId]);

    const fetchAnalytics = async () => {
        if (!pollId) return;
        setLoading(true);
        setError(null);
        try {
            const { data } = await api.get(`/polls/${pollId}/analytics`);
            setData(data);
        } catch (err: any) {
            setError('Failed to load analytics');
        } finally {
            setLoading(false);
        }
    };

    const chartData = data?.breakdown.map((item) => ({
        name: item.option.length > 15 ? item.option.substring(0, 15) + '...' : item.option,
        fullOption: item.option,
        votes: item.count
    })) || [];

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="max-w-3xl">
                <DialogHeader>
                    <DialogTitle className="text-xl font-bold pr-8">
                        Analytics: {question}
                    </DialogTitle>
                </DialogHeader>

                <div className="min-h-[400px]">
                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-[400px] text-muted-foreground">
                            <Loader2 className="w-8 h-8 animate-spin mb-2" />
                            Loading data...
                        </div>
                    ) : error ? (
                        <div className="flex items-center justify-center h-[400px] text-red-500">
                            {error}
                        </div>
                    ) : data ? (
                        <div className="space-y-8 py-4">
                            {/* Summary Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-xl border border-indigo-100 dark:border-indigo-800">
                                    <div className="text-sm font-medium text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">Total Votes</div>
                                    <div className="text-3xl font-black text-indigo-900 dark:text-indigo-100 mt-1">{data.total_votes}</div>
                                </div>
                                <div className="bg-emerald-50 dark:bg-emerald-900/20 p-4 rounded-xl border border-emerald-100 dark:border-emerald-800">
                                    <div className="text-sm font-medium text-emerald-600 dark:text-emerald-400 uppercase tracking-wider">Leading Option</div>
                                    <div className="text-lg font-bold text-emerald-900 dark:text-emerald-100 mt-1 truncate">
                                        {data.breakdown.length > 0
                                            ? data.breakdown.reduce((a, b) => a.count > b.count ? a : b).option
                                            : '-'
                                        }
                                    </div>
                                </div>
                                <div className="bg-amber-50 dark:bg-amber-900/20 p-4 rounded-xl border border-amber-100 dark:border-amber-800">
                                    <div className="text-sm font-medium text-amber-600 dark:text-amber-400 uppercase tracking-wider">Engagement</div>
                                    <div className="text-3xl font-black text-amber-900 dark:text-amber-100 mt-1">Active</div>
                                </div>
                            </div>

                            {/* Chart */}
                            <div className="bg-white dark:bg-zinc-900 p-4 rounded-xl border border-border">
                                <h4 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Vote Breakdown</h4>
                                <div className="h-[300px] w-full">
                                    <ResponsiveContainer width="100%" height="100%">
                                        <BarChart data={chartData} layout="vertical" margin={{ left: 20, right: 20 }}>
                                            <CartesianGrid strokeDasharray="3 3" horizontal={false} opacity={0.3} />
                                            <XAxis type="number" hide />
                                            <YAxis
                                                dataKey="name"
                                                type="category"
                                                tick={{ fontSize: 12, fill: '#888888' }}
                                                width={100}
                                            />
                                            <Tooltip
                                                cursor={{ fill: 'transparent' }}
                                                content={({ active, payload }) => {
                                                    if (active && payload && payload.length) {
                                                        const data = payload[0].payload;
                                                        return (
                                                            <div className="bg-white dark:bg-zinc-800 p-3 border shadow-xl rounded-lg text-sm">
                                                                <p className="font-bold text-foreground mb-1">{data.fullOption}</p>
                                                                <p className="text-indigo-600 font-mono font-bold">{data.votes} votes</p>
                                                            </div>
                                                        );
                                                    }
                                                    return null;
                                                }}
                                            />
                                            <Bar dataKey="votes" radius={[0, 4, 4, 0]} barSize={32}>
                                                {chartData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Bar>
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    ) : null}
                </div>
            </DialogContent>
        </Dialog>
    );
}
