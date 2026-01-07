'use client';

import { useState, useEffect, FormEvent } from 'react';
import { Trash2, Edit, Loader2, PlayCircle, StopCircle, BarChart } from 'lucide-react';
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
  attached_news_id: string | null;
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
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [editingPollId, setEditingPollId] = useState<string | null>(null);

  // Edit States
  const [editQuestion, setEditQuestion] = useState('');
  const [editCategory, setEditCategory] = useState('');
  const [editExpiresAt, setEditExpiresAt] = useState('');
  const [editIsActive, setEditIsActive] = useState(true);
  const [editShowResultsBeforeVoting, setEditShowResultsBeforeVoting] = useState(false);
  const [editTargetAudience, setEditTargetAudience] = useState('');
  const [editAttachedNewsId, setEditAttachedNewsId] = useState('');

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

  useEffect(() => {
    fetchPolls();
    fetchCategories();
    fetchNews();
  }, []);

  const handleEditClick = (poll: Poll) => {
    setEditingPollId(poll.id);
    setEditQuestion(poll.question);
    setEditCategory(poll.category || '');
    setEditExpiresAt(poll.expires_at || '');
    setEditIsActive(poll.is_active);
    setEditShowResultsBeforeVoting(poll.show_results_before_voting);
    setEditTargetAudience(poll.target_audience || '');
    setEditAttachedNewsId(poll.attached_news_id || '');
  };

  const handleEditSubmit = async (e: FormEvent, id: string) => {
    e.preventDefault();
    setError(null);

    try {
      const response = await fetch('/api/polls', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id,
          question: editQuestion,
          category: editCategory || null,
          expires_at: editExpiresAt || null,
          is_active: editIsActive,
          show_results_before_voting: editShowResultsBeforeVoting,
          target_audience: editTargetAudience || null,
          attached_news_id: editAttachedNewsId || null,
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
                      <form onSubmit={(e) => handleEditSubmit(e, poll.id)} className="space-y-3">
                        <input
                          className="w-full p-2 text-sm border rounded-lg"
                          value={editQuestion}
                          onChange={e => setEditQuestion(e.target.value)}
                          placeholder="Poll Question"
                        />
                        <div className="flex gap-2">
                          <select
                            className="p-2 text-sm border rounded-lg"
                            value={editCategory}
                            onChange={e => setEditCategory(e.target.value)}
                          >
                            <option value="">Category...</option>
                            {categories.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
                          </select>
                          <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wide">
                            <input type="checkbox" checked={editIsActive} onChange={e => setEditIsActive(e.target.checked)} />
                            Active
                          </label>
                        </div>
                        <div className="flex gap-2 pt-2">
                          <Button size="sm" type="submit">Save</Button>
                          <Button size="sm" variant="ghost" type="button" onClick={() => setEditingPollId(null)}>Cancel</Button>
                        </div>
                      </form>
                    ) : (
                      <div className="space-y-1">
                        <p className="font-bold text-foreground">{poll.question}</p>
                        {poll.target_audience && <p className="text-xs text-muted-foreground uppercase tracking-wider">Target: {poll.target_audience}</p>}
                      </div>
                    )}
                  </TableCell>
                  <TableCell className="py-4">
                    <Badge variant="outline" className={`gap-1 pr-3 font-bold uppercase tracking-wider text-[10px] ${poll.is_active ? 'bg-green-500/10 text-green-600 border-green-200' : 'bg-gray-100 text-gray-500'}`}>
                      {poll.is_active ? <PlayCircle size={12} /> : <StopCircle size={12} />}
                      {poll.is_active ? 'Active' : 'Closed'}
                    </Badge>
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