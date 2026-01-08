'use client';

import { useState, useEffect, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Trash2, Edit, Loader2, PlayCircle, StopCircle, BarChart, PieChart, CheckCircle2, Calendar, Link as LinkIcon, Target, Globe, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import PollAnalytics from './PollAnalytics';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Poll {
  id: string;
  question: string;
  category: string | null;
  expires_at: string | null;
  is_active: boolean;
  show_results_before_voting: boolean;
  target_audience: string | null;
  is_global: boolean;
  attached_news_ids: string[];
  attached_article_ids: string[];
  attached_news_titles: string[];
  attached_article_titles: string[];
  // Legacy
  attached_news_id: string | null;
  attached_article_id: string | null;
  total_votes: number;
}

interface Category {
  name: string;
}

interface News {
  id: string;
  title: string;
}

export default function PollList() {
  const [polls, setPolls] = useState<Poll[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [articles, setArticles] = useState<News[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingPollId, setEditingPollId] = useState<string | null>(null);

  // Analytics State
  const [analyticsPollId, setAnalyticsPollId] = useState<string | null>(null);

  // Edit States
  const [editQuestion, setEditQuestion] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editExpiresAt, setEditExpiresAt] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);
  const [editIsGlobal, setEditIsGlobal] = useState(false);
  const [editShowResultsBeforeVoting, setEditShowResultsBeforeVoting] = useState(false);
  const [editTargetAudience, setEditTargetAudience] = useState('');
  const [editAttachedNewsIds, setEditAttachedNewsIds] = useState<string[]>([]);
  const [editAttachedArticleIds, setEditAttachedArticleIds] = useState<string[]>([]);

  const fetchPolls = async () => {
    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/polls', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) throw new Error('Failed to fetch polls');

      const data = await response.json();
      setPolls(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await fetch('/api/categories');
      if (response.ok) {
        setCategories(await response.json());
      }
    } catch (err) { console.error(err); }
  };

  const fetchNews = async () => {
    try {
      const response = await fetch('/api/news');
      if (response.ok) {
        const data = await response.json();
        setNewsItems(Array.isArray(data) ? data : (data.data || []));
      }
    } catch (err) { console.error(err); }
  };

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/articles');
      if (response.ok) {
        const data = await response.json();
        setArticles(Array.isArray(data) ? data : (data.data || []));
      }
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchPolls();
    fetchCategories();
    fetchNews();
    fetchArticles();
  }, []);

  const handleEditClick = (poll: Poll) => {
    setEditingPollId(poll.id);
    setEditQuestion(poll.question);
    setEditCategory(poll.category || '');
    setEditExpiresAt(poll.expires_at || '');
    setEditIsActive(poll.is_active);
    setEditIsGlobal(poll.is_global || false);
    setEditShowResultsBeforeVoting(poll.show_results_before_voting);
    setEditTargetAudience(poll.target_audience || '');

    // Handle legacy single ID vs new array
    let newsIds = poll.attached_news_ids || [];
    if (newsIds.length === 0 && poll.attached_news_id) newsIds = [poll.attached_news_id];
    setEditAttachedNewsIds(newsIds);

    let articleIds = poll.attached_article_ids || [];
    if (articleIds.length === 0 && poll.attached_article_id) articleIds = [poll.attached_article_id];
    setEditAttachedArticleIds(articleIds);
  };

  const toggleEditNews = (id: string) => {
    if (!id) return;
    setEditAttachedNewsIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleEditArticle = (id: string) => {
    if (!id) return;
    setEditAttachedArticleIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleEditSubmit = async (e: FormEvent, id: string) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch(`/api/polls/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: editQuestion,
          category: editCategory || null,
          expires_at: editExpiresAt ? new Date(editExpiresAt).toISOString() : null,
          is_active: editIsActive,
          is_global: editIsGlobal,
          show_results_before_voting: editShowResultsBeforeVoting,
          target_audience: editTargetAudience || null,
          attached_news_ids: editAttachedNewsIds,
          attached_article_ids: editAttachedArticleIds,
        }),
      });

      if (!response.ok) {
        const { error } = await response.json();
        throw new Error(error || 'Failed to update poll');
      }

      const updatedPoll = await response.json();
      setPolls(polls.map((poll) => (poll.id === id ? updatedPoll : poll)));
      setEditingPollId(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this poll?')) return;
    try {
      const response = await fetch(`/api/polls/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete poll');
      setPolls(polls.filter((poll) => poll.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Delete failed');
    }
  };

  if (isLoading) return <div className="p-8 text-center text-muted-foreground"><Loader2 className="w-6 h-6 animate-spin mx-auto mb-2" />Loading polls...</div>;

  return (
    <div className="w-full">
      {error && <div className="p-4 mb-4 text-sm text-red-500 bg-red-50 rounded-xl">{error}</div>}

      {/* Analytics Modal */}
      <PollAnalytics
        open={!!analyticsPollId}
        onOpenChange={(open) => !open && setAnalyticsPollId(null)}
        pollId={analyticsPollId}
        question={polls.find(p => p.id === analyticsPollId)?.question || ''}
      />

      {polls.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-border/50 rounded-2xl">
          <BarChart className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-20" />
          <p className="text-muted-foreground font-medium">No active polls found</p>
        </div>
      ) : (
        <div className="rounded-2xl border border-border/50 overflow-hidden bg-white/50">
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent border-border/50">
                <TableHead className="w-[40%] pl-6 py-4 font-black uppercase tracking-widest text-[10px]">Question</TableHead>
                <TableHead className="py-4 font-black uppercase tracking-widest text-[10px]">Status</TableHead>
                <TableHead className="py-4 font-black uppercase tracking-widest text-[10px]">Votes</TableHead>
                <TableHead className="py-4 font-black uppercase tracking-widest text-[10px]">Category</TableHead>
                <TableHead className="text-right pr-6 py-4 font-black uppercase tracking-widest text-[10px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {polls.map((poll) => (
                <TableRow key={poll.id} className="hover:bg-muted/30 border-border/50">
                  <TableCell className="pl-6 py-4 font-medium">
                    {editingPollId === poll.id ? (
                      <motion.form
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        onSubmit={(e: FormEvent) => handleEditSubmit(e, poll.id)}
                        className="space-y-4 p-4 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border-2 border-indigo-100 dark:border-indigo-900/30 shadow-sm"
                      >
                        <div>
                          <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Edit Question</label>
                          <textarea
                            className="w-full p-3 text-sm bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl focus:border-indigo-500 outline-none transition-all resize-none font-bold"
                            value={editQuestion}
                            rows={2}
                            onChange={e => setEditQuestion(e.target.value)}
                            placeholder="Poll Question"
                          />
                        </div>

                        {/* Top Config Grid */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Category</label>
                            <select
                              className="w-full p-2.5 text-sm bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl focus:border-indigo-500 outline-none appearance-none font-medium"
                              value={editCategory}
                              onChange={e => setEditCategory(e.target.value)}
                            >
                              <option value="">General</option>
                              {categories.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                            </select>
                          </div>
                          <div className="flex flex-col gap-2">
                            {/* Active Toggle */}
                            <label className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-lg cursor-pointer group hover:border-indigo-200 transition-all">
                              <div className={cn("w-3 h-3 rounded-full border-2 flex items-center justify-center transition-all", editIsActive ? "border-indigo-600 bg-indigo-600" : "border-zinc-300")}>
                                {editIsActive && <CheckCircle2 className="w-2 h-2 text-white" />}
                              </div>
                              <input type="checkbox" className="sr-only" checked={editIsActive} onChange={e => setEditIsActive(e.target.checked)} />
                              <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400">Active</span>
                            </label>

                            {/* Global Toggle */}
                            <label className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-lg cursor-pointer group hover:border-emerald-200 transition-all">
                              <div className={cn("w-3 h-3 rounded-full border-2 flex items-center justify-center transition-all", editIsGlobal ? "border-emerald-500 bg-emerald-500" : "border-zinc-300")}>
                                {editIsGlobal && <CheckCircle2 className="w-2 h-2 text-white" />}
                              </div>
                              <input type="checkbox" className="sr-only" checked={editIsGlobal} onChange={e => setEditIsGlobal(e.target.checked)} />
                              <span className="text-[10px] font-bold uppercase tracking-wide text-zinc-600 dark:text-zinc-400 flex items-center gap-1">Global Poll <Globe size={8} /></span>
                            </label>
                          </div>
                        </div>

                        {/* Date and Target */}
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Expires At</label>
                            <input
                              type="datetime-local"
                              className="w-full p-2 text-xs bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl focus:border-indigo-500 outline-none font-medium"
                              value={editExpiresAt}
                              onChange={e => setEditExpiresAt(e.target.value)}
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Target Audience</label>
                            <input
                              type="text"
                              className="w-full p-2.5 text-xs bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl focus:border-indigo-500 outline-none font-medium"
                              value={editTargetAudience}
                              onChange={e => setEditTargetAudience(e.target.value)}
                              placeholder="e.g. Everyone"
                            />
                          </div>
                        </div>

                        {/* Multi Selects (Only if not global) */}
                        {!editIsGlobal && (
                          <div className="space-y-3 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                            {/* News */}
                            <div>
                              <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Attach News</label>
                              <select
                                className="w-full p-2 text-xs bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl focus:border-indigo-500 outline-none appearance-none"
                                onChange={(e) => { toggleEditNews(e.target.value); e.target.value = ""; }}
                              >
                                <option value="">+ Add News...</option>
                                {newsItems.map(n => <option key={n.id} value={n.id} disabled={editAttachedNewsIds.includes(n.id)}>{n.title.substring(0, 50)}...</option>)}
                              </select>
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {editAttachedNewsIds.map(id => {
                                  const item = newsItems.find(n => n.id === id);
                                  return item ? (
                                    <span key={id} className="text-[9px] bg-indigo-50 text-indigo-700 border border-indigo-100 px-1.5 py-0.5 rounded-md font-bold flex items-center gap-1">
                                      {item.title.substring(0, 15)}...
                                      <button type="button" onClick={() => toggleEditNews(id)} className="hover:text-red-500"><X size={8} /></button>
                                    </span>
                                  ) : null;
                                })}
                              </div>
                            </div>

                            {/* Articles */}
                            <div>
                              <label className="block text-[10px] font-black uppercase tracking-widest text-zinc-400 mb-1">Attach Articles</label>
                              <select
                                className="w-full p-2 text-xs bg-white dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl focus:border-indigo-500 outline-none appearance-none"
                                onChange={(e) => { toggleEditArticle(e.target.value); e.target.value = ""; }}
                              >
                                <option value="">+ Add Article...</option>
                                {articles.map(a => <option key={a.id} value={a.id} disabled={editAttachedArticleIds.includes(a.id)}>{a.title.substring(0, 50)}...</option>)}
                              </select>
                              <div className="flex flex-wrap gap-1 mt-1.5">
                                {editAttachedArticleIds.map(id => {
                                  const item = articles.find(a => a.id === id);
                                  return item ? (
                                    <span key={id} className="text-[9px] bg-purple-50 text-purple-700 border border-purple-100 px-1.5 py-0.5 rounded-md font-bold flex items-center gap-1">
                                      {item.title.substring(0, 15)}...
                                      <button type="button" onClick={() => toggleEditArticle(id)} className="hover:text-red-500"><X size={8} /></button>
                                    </span>
                                  ) : null;
                                })}
                              </div>
                            </div>
                          </div>
                        )}

                        <div className="flex gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                          <Button size="sm" type="submit" className="flex-1 bg-indigo-600 hover:bg-indigo-700 h-10 rounded-xl font-bold">Save Changes</Button>
                          <Button size="sm" variant="ghost" type="button" onClick={() => setEditingPollId(null)} className="flex-1 h-10 rounded-xl font-bold border-2 border-zinc-100">Cancel</Button>
                        </div>
                      </motion.form>
                    ) : (
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-foreground">{poll.question}</p>
                          {poll.is_global && (
                            <Badge variant="secondary" className="bg-emerald-100 text-emerald-700 hover:bg-emerald-200 border-none text-[9px] px-1.5 py-0 h-5 font-black uppercase tracking-wider flex items-center gap-1">
                              <Globe size={9} /> Global
                            </Badge>
                          )}
                        </div>
                        <div className="flex flex-col gap-1 mt-1">
                          {poll.target_audience && (
                            <span className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider flex items-center gap-1">
                              <Target size={10} /> Target: {poll.target_audience}
                            </span>
                          )}

                          {/* Attached News List */}
                          {poll.attached_news_titles && poll.attached_news_titles.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {poll.attached_news_titles.map((title, i) => (
                                <span key={i} className="text-[10px] bg-indigo-50 text-indigo-600 px-1.5 py-0.5 rounded border border-indigo-100 font-bold uppercase tracking-tight flex items-center gap-1 truncate max-w-[200px]" title={title}>
                                  <LinkIcon size={9} /> News: {title.substring(0, 20)}...
                                </span>
                              ))}
                            </div>
                          )}

                          {/* Attached Articles List */}
                          {poll.attached_article_titles && poll.attached_article_titles.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                              {poll.attached_article_titles.map((title, i) => (
                                <span key={i} className="text-[10px] bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded border border-purple-100 font-bold uppercase tracking-tight flex items-center gap-1 truncate max-w-[200px]" title={title}>
                                  <LinkIcon size={9} /> Art: {title.substring(0, 20)}...
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="outline" className={`gap-1 pr-3 font-bold uppercase tracking-wider text-[10px] ${!poll.is_active
                      ? 'bg-gray-100 text-gray-500'
                      : (poll.expires_at && new Date(poll.expires_at) < new Date())
                        ? 'bg-red-500/10 text-red-600 border-red-200'
                        : 'bg-green-500/10 text-green-600 border-green-200'
                      }`}>
                      {!poll.is_active
                        ? <><StopCircle size={12} /> Closed</>
                        : (poll.expires_at && new Date(poll.expires_at) < new Date())
                          ? <><StopCircle size={12} /> Expired</>
                          : <><PlayCircle size={12} /> Active</>
                      }
                    </Badge>
                    {poll.expires_at && (
                      <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-tight mt-1 ml-1 flex items-center gap-1">
                        <Calendar className="w-2.5 h-2.5" />
                        {new Date(poll.expires_at) < new Date() ? 'Ended: ' : 'Ends: '}
                        {new Date(poll.expires_at).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </p>
                    )}
                  </TableCell>
                  <TableCell className="py-4">
                    <div className="flex items-center gap-2 font-mono font-bold text-sm">
                      <BarChart size={14} className="text-muted-foreground" />
                      {poll.total_votes}
                    </div>
                  </TableCell>
                  <TableCell className="py-4">
                    {poll.category ? (
                      <Badge variant="secondary" className="font-bold uppercase tracking-widest text-[10px]">{poll.category}</Badge>
                    ) : <span className="text-muted-foreground text-xs">-</span>}
                  </TableCell>
                  <TableCell className="text-right pr-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setAnalyticsPollId(poll.id)}
                        className="h-8 w-8 p-0 rounded-lg hover:bg-indigo-50 hover:text-indigo-500 text-indigo-400"
                      >
                        <PieChart size={16} />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => handleEditClick(poll)} className="h-8 w-8 p-0 rounded-lg hover:bg-blue-50 hover:text-blue-500">
                        <Edit size={16} />
                      </Button>
                      <Button size="sm" variant="ghost" onClick={() => handleDelete(poll.id)} className="h-8 w-8 p-0 rounded-lg hover:bg-red-50 hover:text-red-500 text-red-400">
                        <Trash2 size={16} />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}