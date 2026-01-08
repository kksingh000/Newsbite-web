'use client';

import { useState, useEffect } from 'react';
import { api } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, CheckCircle2, BarChart3, Trophy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface PollOption {
    option: string;
    count: number;
}

interface Analytics {
    total_votes: number;
    breakdown: PollOption[];
    trend: any;
}

interface Poll {
    id: string;
    question: string;
    options: string[];
    total_votes: number;
    show_results_before_voting: boolean;
    category?: string;
    expires_at?: string;
    is_active: boolean;
}

interface PollWidgetProps {
    newsId?: string;
    articleId?: string;
    category?: string;
}

export default function PollWidget({ newsId, articleId, category }: PollWidgetProps) {
    const [poll, setPoll] = useState<Poll | null>(null);
    const [analytics, setAnalytics] = useState<Analytics | null>(null);
    const [loading, setLoading] = useState(true);
    const [voting, setVoting] = useState(false);

    // Derived state for voting status inside useEffect/render
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    const [showResults, setShowResults] = useState(false);

    useEffect(() => {
        const fetchPoll = async () => {
            try {
                const queryParams = new URLSearchParams();
                if (newsId) queryParams.append('newsId', newsId);
                if (articleId) queryParams.append('articleId', articleId);
                if (category) queryParams.append('category', category);

                const { data } = await api.get(`/polls/relevant?${queryParams.toString()}`);

                if (data) {
                    setPoll(data);
                    const votedPolls = JSON.parse(localStorage.getItem('voted_polls') || '[]');
                    const isVoted = votedPolls.includes(data.id);

                    const isExpired = data.expires_at ? new Date(data.expires_at) < new Date() : false;
                    const isClosed = !data.is_active || isExpired;

                    if (isVoted || isClosed) {
                        setShowResults(true);
                        fetchResults(data.id);
                    } else if (data.show_results_before_voting) {
                        // Optional: could show results initially if allowed
                    }
                }
            } catch (err) {
                console.error('Failed to fetch poll:', err);
            } finally {
                setLoading(false);
            }
        };

        fetchPoll();
    }, [newsId, articleId, category]);

    const fetchResults = async (pollId: string) => {
        try {
            const { data } = await api.get(`/polls/${pollId}/analytics`);
            setAnalytics(data);
        } catch (err) {
            console.error('Failed to fetch results', err);
        }
    };

    const handleVote = async () => {
        if (!poll || selectedIndex === null) return;

        const selectedOption = poll.options[selectedIndex];

        setVoting(true);
        try {
            await api.post(`/polls/${poll.id}/vote`, { option: selectedOption });

            const votedPolls = JSON.parse(localStorage.getItem('voted_polls') || '[]');
            votedPolls.push(poll.id);
            localStorage.setItem('voted_polls', JSON.stringify(votedPolls));

            setShowResults(true);
            toast.success('Thanks for voting!');
            fetchResults(poll.id);
        } catch (err: any) {
            console.error('Vote Error:', err);
            const msg = err.response?.data?.error || err.message || 'Failed to vote';

            if (typeof msg === 'string' && msg.includes('already voted')) {
                setShowResults(true);
                fetchResults(poll.id);
                toast.info('You have already voted on this poll.');
            } else if (msg.includes('expired') || msg.includes('closed')) {
                toast.error('This poll has ended.');
                setShowResults(true);
                fetchResults(poll.id);
            } else {
                toast.error('Could not record vote. Please try again.');
            }
        } finally {
            setVoting(false);
        }
    };

    if (loading) return null;
    if (!poll) return null;

    const isExpired = poll.expires_at ? new Date(poll.expires_at) < new Date() : false;
    const isClosed = !poll.is_active || isExpired;

    const total = analytics?.total_votes || poll.total_votes || 1;
    const getPercentage = (count: number) => Math.round((count / total) * 100);

    // Identify winner
    const winner = analytics?.breakdown.reduce((prev, current) =>
        (prev.count > current.count) ? prev : current
        , { count: -1, option: '' });

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-2xl mx-auto my-12"
        >
            <div className="relative overflow-hidden bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl">
                {/* Decorative gradients */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                <div className="p-6 md:p-8 relative z-10">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-indigo-100 dark:bg-indigo-900/30 p-2 rounded-lg text-indigo-600 dark:text-indigo-400">
                            <BarChart3 size={20} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 leading-tight">
                                {poll.question}
                            </h3>
                            <div className="flex items-center gap-2 mt-1">
                                <p className="text-xs text-zinc-500 font-medium uppercase tracking-wider">
                                    {showResults ? 'Results' : 'Your Opinion Matters'}
                                </p>
                                {isClosed && (
                                    <span className="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider">
                                        Ended
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {showResults && analytics ? (
                            <motion.div
                                key="results"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="space-y-4"
                            >
                                {poll.options.map((opt, idx) => {
                                    const stat = analytics.breakdown.find(b => b.option === opt);
                                    const count = stat ? stat.count : 0;
                                    const percent = getPercentage(count);
                                    const isSelected = selectedIndex === idx;
                                    const isWinner = winner && winner.count > 0 && winner.option === opt;

                                    return (
                                        <div key={`${opt}-${idx}`} className="relative group">
                                            <div className="flex justify-between text-sm mb-1.5 relative z-10">
                                                <span className={cn(
                                                    "font-bold flex items-center gap-2",
                                                    isWinner ? "text-indigo-600 dark:text-indigo-400" : "text-zinc-700 dark:text-zinc-300"
                                                )}>
                                                    {opt}
                                                    {isWinner && <Trophy size={14} className="text-yellow-500" />}
                                                </span>
                                                <span className="font-mono font-medium text-zinc-500">{percent}%</span>
                                            </div>
                                            <div className="h-3 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${percent}%` }}
                                                    transition={{ duration: 1, ease: "easeOut" }}
                                                    className={cn(
                                                        "h-full rounded-full",
                                                        isWinner ? "bg-gradient-to-r from-indigo-500 to-purple-500" : "bg-zinc-300 dark:bg-zinc-600"
                                                    )}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                                <div className="pt-4 flex items-center justify-between text-sm text-zinc-500 border-t border-zinc-100 dark:border-zinc-800">
                                    <span>Total votes: <span className="font-bold text-zinc-900 dark:text-zinc-100">{analytics.total_votes}</span></span>
                                    {!showResults && (
                                        <button onClick={() => setShowResults(false)} className="hover:text-indigo-600 transition-colors">
                                            Back to voting
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="voting"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="space-y-3"
                            >
                                {poll.options.map((opt, idx) => (
                                    <label
                                        key={`${opt}-${idx}`}
                                        className={cn(
                                            "relative flex items-center p-4 rounded-xl border-2 cursor-pointer transition-all duration-200 group",
                                            selectedIndex === idx
                                                ? "border-indigo-600 bg-indigo-50/50 dark:bg-indigo-900/20 shadow-sm"
                                                : "border-zinc-100 dark:border-zinc-800 hover:border-indigo-200 dark:hover:border-indigo-800 hover:bg-zinc-50 dark:hover:bg-zinc-800/50",
                                            isClosed && "opacity-50 cursor-not-allowed grayscale"
                                        )}
                                    >
                                        <input
                                            type="radio"
                                            name="poll-option"
                                            value={idx}
                                            checked={selectedIndex === idx}
                                            onChange={() => !isClosed && setSelectedIndex(idx)}
                                            disabled={isClosed}
                                            className="sr-only"
                                        />
                                        <div className={cn(
                                            "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors mr-4",
                                            selectedIndex === idx
                                                ? "border-indigo-600"
                                                : "border-zinc-300 dark:border-zinc-600 group-hover:border-indigo-400"
                                        )}>
                                            {selectedIndex === idx && (
                                                <motion.div
                                                    layoutId="radio-dot"
                                                    className="w-2.5 h-2.5 rounded-full bg-indigo-600"
                                                />
                                            )}
                                        </div>
                                        <span className={cn(
                                            "font-medium transition-colors",
                                            selectedIndex === idx ? "text-indigo-900 dark:text-indigo-100" : "text-zinc-700 dark:text-zinc-300"
                                        )}>
                                            {opt}
                                        </span>
                                    </label>
                                ))}

                                <div className="pt-2">
                                    <Button
                                        onClick={handleVote}
                                        disabled={selectedIndex === null || voting || isClosed}
                                        className="w-full py-6 text-lg font-bold bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-lg shadow-indigo-200 dark:shadow-none transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {voting ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : isClosed ? 'Poll Ended' : <CheckCircle2 className="w-5 h-5 mr-2" />}
                                        {voting ? 'Processing...' : isClosed ? 'Voting Closed' : 'Submit Vote'}
                                    </Button>

                                    {poll.show_results_before_voting && !isClosed && (
                                        <button
                                            onClick={() => { setShowResults(true); fetchResults(poll.id); }}
                                            className="w-full mt-4 text-sm font-medium text-zinc-500 hover:text-indigo-600 transition-colors"
                                        >
                                            View Results without voting
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}
