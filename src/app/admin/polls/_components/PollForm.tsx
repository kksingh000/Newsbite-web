'use client';

import { useState, useEffect, FormEvent } from 'react';
import { api } from '@/lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus,
  Trash2,
  HelpCircle,
  Layout,
  Target,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Eye,
  Settings2,
  BarChart3,
  Globe,
  Link as LinkIcon,
  X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface Category {
  name: string;
}

interface News {
  id: string;
  title: string;
}

interface PollFormProps {
  onSuccess?: () => void;
}

export default function PollForm({ onSuccess }: PollFormProps) {
  const [question, setQuestion] = useState('');
  const [category, setCategory] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [isGlobal, setIsGlobal] = useState(false);
  const [showResultsBeforeVoting, setShowResultsBeforeVoting] = useState(false);
  const [targetAudience, setTargetAudience] = useState('');

  // Multi-select states
  const [attachedNewsIds, setAttachedNewsIds] = useState<string[]>([]);
  const [attachedArticleIds, setAttachedArticleIds] = useState<string[]>([]);

  const [categories, setCategories] = useState<Category[]>([]);
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [articles, setArticles] = useState<News[]>([]);

  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState<string[]>(['', '']);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, newsRes, artRes] = await Promise.all([
          api.get('/categories'),
          api.get('/news'),
          api.get('/articles')
        ]);

        setCategories(catRes.data);
        setNewsItems(Array.isArray(newsRes.data) ? newsRes.data : (newsRes.data.data || []));
        setArticles(Array.isArray(artRes.data) ? artRes.data : (artRes.data.data || []));
      } catch (err) {
        console.error('Failed to load initial data', err);
      }
    };
    fetchData();
  }, []);

  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    if (options.length < 6) setOptions([...options, '']);
    else toast.error('Maximum 6 options allowed');
  };

  const removeOption = (index: number) => {
    if (options.length <= 2) return;
    setOptions(options.filter((_, i) => i !== index));
  };

  // Multi-select handlers
  const toggleNews = (id: string) => {
    if (!id) return;
    setAttachedNewsIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleArticle = (id: string) => {
    if (!id) return;
    setAttachedArticleIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    const validOptions = options.filter(opt => opt.trim() !== '');

    if (validOptions.length < 2) {
      setError('At least 2 valid options are required');
      setIsLoading(false);
      return;
    }

    try {
      await api.post('/polls', {
        question,
        options: validOptions,
        category: category || null,
        expires_at: expiresAt ? new Date(expiresAt).toISOString() : null,
        is_active: isActive,
        is_global: isGlobal,
        show_results_before_voting: showResultsBeforeVoting,
        target_audience: targetAudience || null,
        attached_news_ids: attachedNewsIds,
        attached_article_ids: attachedArticleIds,
      });

      toast.success('Poll created successfully!');

      // Reset form
      setQuestion('');
      setOptions(['', '']);
      setCategory('');
      setExpiresAt('');
      setIsActive(true);
      setIsGlobal(false);
      setShowResultsBeforeVoting(false);
      setTargetAudience('');
      setAttachedNewsIds([]);
      setAttachedArticleIds([]);

      if (onSuccess) onSuccess();
    } catch (err: any) {
      const msg = err.response?.data?.error || err.message || 'An error occurred';
      setError(msg);
      toast.error(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-8 space-y-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/50 flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-indigo-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Basic Information</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2">Poll Question</label>
                <textarea
                  required
                  rows={2}
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  placeholder="What do you want to ask?"
                  className="w-full bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:border-indigo-500 focus:ring-0 transition-all outline-none resize-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-2">
                    <Layout className="w-3.5 h-3.5" /> Category
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:border-indigo-500 outline-none appearance-none cursor-pointer"
                  >
                    <option value="">General</option>
                    {categories.map((cat) => (
                      <option key={cat.name} value={cat.name}>{cat.name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-zinc-700 dark:text-zinc-300 mb-2 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5" /> Expiration Date
                  </label>
                  <input
                    type="datetime-local"
                    value={expiresAt}
                    onChange={(e) => setExpiresAt(e.target.value)}
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:border-indigo-500 outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/50 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Settings2 className="w-4 h-4 text-purple-500" />
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Poll Options</h3>
              </div>
              <span className="text-[10px] bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded font-black opacity-60 uppercase">{options.length}/6</span>
            </div>
            <div className="p-6 space-y-3">
              <AnimatePresence mode="popLayout">
                {options.map((option, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="relative group flex items-center gap-3"
                  >
                    <div className="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400">{index + 1}</div>
                    <input
                      type="text"
                      value={option}
                      onChange={(e) => handleOptionChange(index, e.target.value)}
                      required
                      placeholder={`Option ${index + 1}`}
                      className="flex-1 bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-3 text-zinc-900 dark:text-white focus:border-indigo-500 outline-none transition-all"
                    />
                    {options.length > 2 && (
                      <button
                        type="button"
                        onClick={() => removeOption(index)}
                        className="p-3 text-zinc-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-all"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>

              {options.length < 6 && (
                <button
                  type="button"
                  onClick={addOption}
                  className="w-full mt-4 py-3 flex items-center justify-center gap-2 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl text-zinc-500 hover:text-indigo-600 hover:border-indigo-500 dark:hover:border-indigo-800 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 transition-all font-bold text-sm"
                >
                  <Plus size={18} /> Add Another Option
                </button>
              )}
            </div>
          </div>

          {/* Targeting & Multi-select */}
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden text-sm">
            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-800/50 flex items-center gap-2">
              <Target className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Targeting & Visibility</h3>
            </div>
            <div className="p-6 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  {/* Toggles */}
                  <label className="flex items-center gap-3 group cursor-pointer">
                    <div className={cn("w-10 h-6 rounded-full relative transition-colors duration-200", isActive ? "bg-indigo-600" : "bg-zinc-200 dark:bg-zinc-800")}>
                      <input type="checkbox" className="sr-only" checked={isActive} onChange={e => setIsActive(e.target.checked)} />
                      <div className={cn("w-4 h-4 rounded-full bg-white absolute top-1 transition-transform duration-200 shadow-sm", isActive ? "left-5" : "left-1")} />
                    </div>
                    <div>
                      <span className="font-bold text-zinc-700 dark:text-zinc-300">Poll is Active</span>
                      <p className="text-[11px] text-zinc-400">Turn off to hide the poll completely</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 group cursor-pointer">
                    <div className={cn("w-10 h-6 rounded-full relative transition-colors duration-200", isGlobal ? "bg-emerald-500" : "bg-zinc-200 dark:bg-zinc-800")}>
                      <input type="checkbox" className="sr-only" checked={isGlobal} onChange={e => setIsGlobal(e.target.checked)} />
                      <div className={cn("w-4 h-4 rounded-full bg-white absolute top-1 transition-transform duration-200 shadow-sm", isGlobal ? "left-5" : "left-1")} />
                    </div>
                    <div>
                      <span className="font-bold text-zinc-700 dark:text-zinc-300 flex items-center gap-1"><Globe size={14} /> Start Global Poll</span>
                      <p className="text-[11px] text-zinc-400">Visible on ALL news and articles</p>
                    </div>
                  </label>
                </div>

                <div>
                  <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase tracking-wide text-[10px]">Target Audience Label</label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="e.g. Everyone"
                    className="w-full bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-white focus:border-indigo-500 outline-none"
                  />
                </div>
              </div>

              {!isGlobal && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                  {/* Multi-select News */}
                  <div className="space-y-2">
                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase tracking-wide text-[10px]">Attach to News</label>
                    <select
                      onChange={(e) => { toggleNews(e.target.value); e.target.value = ""; }}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-white focus:border-indigo-500 outline-none cursor-pointer"
                    >
                      <option value="">Select News...</option>
                      {newsItems.map(n => <option key={n.id} value={n.id} disabled={attachedNewsIds.includes(n.id)}>{n.title}</option>)}
                    </select>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {attachedNewsIds.map(id => {
                        const item = newsItems.find(n => n.id === id);
                        return item ? (
                          <div key={id} className="flex items-center gap-1 bg-indigo-50 text-indigo-700 border border-indigo-100 px-2 py-1 rounded-lg text-xs font-bold">
                            <span className="truncate max-w-[150px]">{item.title}</span>
                            <button type="button" onClick={() => toggleNews(id)} className="hover:text-indigo-900"><X size={12} /></button>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>

                  {/* Multi-select Articles */}
                  <div className="space-y-2">
                    <label className="block font-bold text-zinc-700 dark:text-zinc-300 mb-1.5 uppercase tracking-wide text-[10px]">Attach to Articles</label>
                    <select
                      onChange={(e) => { toggleArticle(e.target.value); e.target.value = ""; }}
                      className="w-full bg-zinc-50 dark:bg-zinc-950 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl px-4 py-2.5 text-zinc-900 dark:text-white focus:border-indigo-500 outline-none cursor-pointer"
                    >
                      <option value="">Select Article...</option>
                      {articles.map(a => <option key={a.id} value={a.id} disabled={attachedArticleIds.includes(a.id)}>{a.title}</option>)}
                    </select>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {attachedArticleIds.map(id => {
                        const item = articles.find(a => a.id === id);
                        return item ? (
                          <div key={id} className="flex items-center gap-1 bg-purple-50 text-purple-700 border border-purple-100 px-2 py-1 rounded-lg text-xs font-bold">
                            <span className="truncate max-w-[150px]">{item.title}</span>
                            <button type="button" onClick={() => toggleArticle(id)} className="hover:text-purple-900"><X size={12} /></button>
                          </div>
                        ) : null;
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {error && (
            <div className="p-4 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-500 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500" />
              <p className="text-sm font-medium text-red-700 dark:text-red-400">{error}</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full h-14 text-lg font-black uppercase tracking-widest bg-gradient-to-r from-indigo-600 via-indigo-700 to-purple-700 hover:from-indigo-700 hover:to-purple-800 text-white shadow-xl shadow-indigo-200 dark:shadow-none transition-all hover:scale-[1.01] active:scale-[0.99] rounded-2xl"
          >
            {isLoading ? (
              <><Loader2 className="w-6 h-6 animate-spin mr-3" /> Processing...</>
            ) : (
              <><CheckCircle2 className="w-6 h-6 mr-3" /> Create Draft Poll</>
            )}
          </Button>
        </form>
      </div>

      {/* Preview Section */}
      <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
        {/* Live Preview UI (Same as before) */}
        <div className="flex items-center gap-2 px-1">
          <Eye className="w-4 h-4 text-zinc-400" />
          <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-400">Live Preview</h3>
        </div>

        <div className="relative p-6 rounded-3xl bg-zinc-100 dark:bg-zinc-800/50 border-2 border-dashed border-zinc-200 dark:border-zinc-700 flex items-center justify-center min-h-[400px]">
          <div className="w-full max-w-sm">
            <motion.div
              layout
              className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden pointer-events-none"
            >
              <div className="h-1 w-full bg-gradient-to-r from-indigo-500 to-purple-500" />
              <div className="p-5">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400">Preview Poll</div>
                </div>
                <h4 className="text-lg font-bold text-zinc-800 dark:text-white leading-tight mb-5">
                  {question || "Wait, your amazing question goes here!"}
                </h4>

                <div className="space-y-2 mb-6">
                  {options.map((opt, i) => (
                    <div key={i} className="p-3 border-2 border-zinc-100 dark:border-zinc-800 rounded-xl flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border-2 border-zinc-200 dark:border-zinc-700" />
                      <span className="text-xs font-bold text-zinc-500">{opt || `Option ${i + 1}...`}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            {isGlobal && (
              <div className="mt-4 flex justify-center">
                <span className="bg-emerald-100 text-emerald-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1">
                  <Globe size={12} /> Global Poll
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}