'use client';

import { useState, useEffect, FormEvent } from 'react';
import { api } from '@/lib/api';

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
  const [showResultsBeforeVoting, setShowResultsBeforeVoting] = useState(false);
  const [targetAudience, setTargetAudience] = useState('');
  const [attachedNewsId, setAttachedNewsId] = useState('');
  const [categories, setCategories] = useState<Category[]>([]);
  const [newsItems, setNewsItems] = useState<News[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [options, setOptions] = useState<string[]>(['', '']); // Initial 2 empty options

  // Options handlers
  const handleOptionChange = (index: number, value: string) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, '']);
  };

  const removeOption = (index: number) => {
    if (options.length <= 2) return;
    const newOptions = options.filter((_, i) => i !== index);
    setOptions(newOptions);
  };

  // Fetch categories and news for dropdowns
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get('/categories');
        setCategories(data);
      } catch (err: any) {
        setError(err.response?.data?.error || err.message || 'Failed to load categories');
      }
    };

    const fetchNews = async () => {
      try {
        const { data } = await api.get('/news');
        // Handle response where data might be nested in a .data property
        const items = Array.isArray(data) ? data : (data.data || []);
        setNewsItems(items);
      } catch (err: any) {
        setError(err.response?.data?.error || err.message || 'Failed to load news');
      }
    };

    fetchCategories();
    fetchNews();
  }, []);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setIsLoading(true);

    // Filter out empty options
    const validOptions = options.filter(opt => opt.trim() !== '');

    if (validOptions.length < 2) {
      setError('At least 2 valid options are required');
      setIsLoading(false);
      return;
    }

    try {
      const response = await api.post('/polls', {
        question,
        options: validOptions,
        category: category || null,
        expires_at: expiresAt || null,
        is_active: isActive,
        show_results_before_voting: showResultsBeforeVoting,
        target_audience: targetAudience || null,
        attached_news_id: attachedNewsId || null,
      });

      const poll = response.data;
      setSuccess(`Poll "${poll.question}" created successfully!`);
      setQuestion('');
      setOptions(['', '']);
      setCategory('');
      setExpiresAt('');
      setIsActive(true);
      setShowResultsBeforeVoting(false);
      setTargetAudience('');
      setAttachedNewsId('');

      // Trigger refresh in parent
      if (onSuccess) {
        onSuccess();
      }
    } catch (err: any) {
      setError(err.response?.data?.error || err.message || 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="question" className="block text-sm font-medium text-gray-700">
            Question
          </label>
          <input
            type="text"
            id="question"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            required
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="Enter poll question"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Options</label>
          <div className="space-y-2">
            {options.map((option, index) => (
              <div key={index} className="flex gap-2">
                <input
                  type="text"
                  value={option}
                  onChange={(e) => handleOptionChange(index, e.target.value)}
                  required
                  placeholder={`Option ${index + 1}`}
                  className="flex-1 rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(index)}
                    className="text-red-500 hover:text-red-700 text-sm font-medium"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addOption}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-medium"
            >
              + Add Option
            </button>
          </div>
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
            Category (Optional)
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.name} value={cat.name}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="expiresAt" className="block text-sm font-medium text-gray-700">
            Expires At (Optional)
          </label>
          <input
            type="datetime-local"
            id="expiresAt"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          />
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            <span className="ml-2 text-sm text-gray-700">Is Active</span>
          </label>
        </div>

        <div>
          <label className="flex items-center">
            <input
              type="checkbox"
              checked={showResultsBeforeVoting}
              onChange={(e) => setShowResultsBeforeVoting(e.target.checked)}
              className="rounded border-gray-300 text-indigo-600 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            />
            <span className="ml-2 text-sm text-gray-700">Show Results Before Voting</span>
          </label>
        </div>

        <div>
          <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-700">
            Target Audience (Optional)
          </label>
          <input
            type="text"
            id="targetAudience"
            value={targetAudience}
            onChange={(e) => setTargetAudience(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
            placeholder="e.g., All users, Subscribers"
          />
        </div>

        <div>
          <label htmlFor="attachedNewsId" className="block text-sm font-medium text-gray-700">
            Attached News (Optional)
          </label>
          <select
            id="attachedNewsId"
            value={attachedNewsId}
            onChange={(e) => setAttachedNewsId(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
          >
            <option value="">Select a news article</option>
            {newsItems.map((news) => (
              <option key={news.id} value={news.id}>
                {news.title}
              </option>
            ))}
          </select>
        </div>

        {error && (
          <div className="text-red-500 text-sm">{error}</div>
        )}
        {success && (
          <div className="text-green-500 text-sm">{success}</div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-400"
        >
          {isLoading ? 'Creating...' : 'Create Poll'}
        </button>
      </form>
    </div>
  );
}