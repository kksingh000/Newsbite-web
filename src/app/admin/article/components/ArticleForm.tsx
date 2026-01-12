'use client';

import React, { useState, useEffect, ChangeEvent, FormEvent, useRef } from 'react';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { useRouter, useSearchParams } from 'next/navigation';
import { slugify } from '@/lib/utils';
import RichTextEditor from './RichTextEditor';
import { getImageUrl } from '@/lib/image-utils';
import { useCategories } from '@/hooks/use-categories';

interface FormData {
  title: string;
  subtitle: string;
  slug: string;
  meta_description: string;
  keywords: string;
  author_name: string;
  author_avatar: string;
  date: string;
  read_time: string;
  category: string;
  content: string;
  tags: string[];
  image_url: string;
  image_alt_text: string;
  status: 'draft' | 'published' | 'scheduled';
  scheduled_date: string;
}

interface ArticleFormProps {
  initialData?: any;
  onSuccess?: () => void;
  onCancel?: () => void;
}

const ArticleForm: React.FC<ArticleFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const [formData, setFormData] = useState<FormData>({
    title: initialData?.title || '',
    subtitle: initialData?.subtitle || '',
    slug: initialData?.slug || '',
    meta_description: initialData?.meta_description || '',
    keywords: initialData?.keywords || '',
    author_name: initialData?.author_name || 'Unknown',
    author_avatar: initialData?.author_avatar || 'https://ui-avatars.com/api/?name=Newsbite+User&background=random',
    date: initialData?.date ? new Date(initialData.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    read_time: initialData?.read_time || '1 min read',
    category: initialData?.category || '',
    content: initialData?.content || '',
    tags: initialData?.tags || [],
    image_url: initialData?.image_url || '',
    image_alt_text: initialData?.image_alt_text || '',
    status: initialData?.status || 'draft',
    scheduled_date: initialData?.scheduled_date
      ? new Date(initialData.scheduled_date).toISOString().slice(0, 16)
      : '',
  });

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(initialData?.image_url ? getImageUrl(initialData.image_url) : null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const { categories: fetchedCategories, createCategory } = useCategories();
  const [availableTags, setAvailableTags] = useState<string[]>(['tech', 'news', 'trending']);
  const [showNewCategoryModal, setShowNewCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const autoSaveInterval = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  // Only use URL ID if initialData is not provided
  const articleId = initialData?.id || searchParams.get('id');

  // Fetch user only if creating new article without initialData
  useEffect(() => {
    if (initialData) return;

    const fetchUser = async () => {
      try {
        const { data: profile } = await api.get('/auth/profile');
        if (!profile || (profile.role !== 'admin' && profile.role !== 'ADMIN')) {
          // check
        }
        setIsAdmin(true);
        setFormData((prev) => ({
          ...prev,
          author_name: profile.display_name || profile.name || profile.email || 'Unknown',
          author_avatar: profile.avatar_url || 'https://ui-avatars.com/api/?name=Newsbite+User&background=random',
        }));
      } catch (err) {
        // silent fail
      }
    };
    fetchUser();
  }, [initialData]);

  // Fetch article if editing AND no initialData provided (fallback to URL)
  useEffect(() => {
    if (!articleId || initialData) return;

    const fetchArticle = async () => {
      try {
        const response = await api.get(`/articles/${articleId}`);
        const article = response.data;
        setFormData({
          title: article.title || '',
          subtitle: article.subtitle || '',
          slug: article.slug || '',
          meta_description: article.meta_description || '',
          keywords: article.keywords || '',
          author_name: article.author_name || 'Unknown',
          author_avatar: article.author_avatar || 'https://ui-avatars.com/api/?name=Newsbite+User&background=random',
          date: article.date ? new Date(article.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
          read_time: article.read_time || '1 min read',
          category: article.category || '',
          content: article.content || '',
          tags: article.tags || [],
          image_url: article.image_url || '',
          image_alt_text: article.image_alt_text || '',
          status: article.status || 'draft',
          scheduled_date: article.scheduled_date
            ? new Date(article.scheduled_date).toISOString().slice(0, 16)
            : '',
        });
        setImagePreview(getImageUrl(article.image_url));
      } catch (err: any) {
        const errMsg = err.response?.data?.error || err.message;
        setError(`Failed to fetch article: ${errMsg}`);
        toast.error(`Error fetching article: ${errMsg}`);
      }
    };
    fetchArticle();
  }, [articleId, initialData]);

  // Calculate read time
  useEffect(() => {
    const words = formData.content.split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(words / 200) || 1;
    setFormData((prev) => ({ ...prev, read_time: `${minutes} min read` }));
  }, [formData.content]);

  // Helper for Image Upload
  const uploadImage = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append('file', file);
    const { data } = await api.post("/storage/upload", formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data.url;
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value || '' }));
  };

  const handleTitleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev,
      title,
      slug: slugify(title),
    }));
  };

  const handleTagInput = (e: ChangeEvent<HTMLInputElement>) => {
    const tags = e.target.value.split(',').map((tag) => tag.trim()).filter(Boolean);
    setFormData((prev) => ({ ...prev, tags }));
    const lastTag = tags[tags.length - 1];
    if (lastTag && !availableTags.includes(lastTag)) {
      setAvailableTags((prev) => [...prev, lastTag]);
    }
  };

  const handleTagSelect = (tag: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter((t) => t !== tag)
        : [...prev.tags, tag],
    }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
      setError('Invalid image type. Please upload JPEG, PNG, or GIF.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError('Image size exceeds 5MB limit.');
      return;
    }

    setImageFile(file);
    setUploadProgress(0);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 90) {
            clearInterval(interval);
            return 90;
          }
          return prev + 10;
        });
      }, 200);
    };
    reader.readAsDataURL(file);
  };

  const handleStatusChange = (status: 'draft' | 'published' | 'scheduled') => {
    setFormData((prev) => ({
      ...prev,
      status,
      scheduled_date: status === 'scheduled' && !prev.scheduled_date
        ? new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().slice(0, 16)
        : status !== 'scheduled' ? '' : prev.scheduled_date,
    }));
  };

  const handleAddCategory = async () => {
    if (newCategory) {
      try {
        await createCategory(newCategory);
        setFormData((prev) => ({ ...prev, category: newCategory }));
        setNewCategory('');
        setShowNewCategoryModal(false);
        toast.success('Category created successfully');
      } catch (e: any) {
        toast.error(e.response?.data?.message || 'Failed to create category');
      }
    }
  };

  const handleEditorImageUpload = async (file: File): Promise<string> => {
    return await uploadImage(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    try {
      if (!formData.title) throw new Error('Title is required');
      if (!formData.subtitle) throw new Error('Subtitle is required');
      if (!formData.slug) throw new Error('Slug is required');
      if (!formData.date) throw new Error('Date is required');
      if (!formData.read_time) throw new Error('Read time is required');
      if (!formData.category) throw new Error('Category is required');
      if (!formData.content) throw new Error('Content is required');
      if (!formData.tags.length) throw new Error('At least one tag is required');

      let image_url = formData.image_url;
      if (imageFile) {
        image_url = await uploadImage(imageFile);
        setUploadProgress(100);
      }

      if (!image_url) {
        throw new Error('Please provide an article image');
      }

      if (formData.status === 'scheduled' && !formData.scheduled_date) {
        throw new Error('Scheduled date is required for scheduled articles');
      }

      const submissionData = {
        ...formData,
        image_url,
        status: formData.status,
        scheduled_date: formData.status === 'scheduled' ? formData.scheduled_date : undefined,
      };

      if (articleId) {
        await api.put(`/articles/${articleId}`, submissionData);
      } else {
        await api.post('/articles', submissionData);
      }

      setLastSaved(new Date());
      if (!e.defaultPrevented) {
        toast.success(`Article ${formData.status === 'published' ? 'published' : formData.status === 'scheduled' ? 'scheduled' : 'saved as draft'} successfully!`);
        if (onSuccess) {
          onSuccess();
        } else {
          setTimeout(() => router.push('/admin/articles'), 2000);
        }
      }
    } catch (err: any) {
      const message = err.response?.data?.error || err.message || 'Failed to submit article';
      setError(message);
      if (!e.defaultPrevented) {
        toast.error(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (error && !isAdmin && !initialData && !articleId) {
    // Show error only if we are hard blocked (not just API error on field)
    // Actually let's just show form with error banner
  }

  return (
    <div className="bg-card w-full">
      <form onSubmit={handleSubmit} className="bg-card text-card-foreground p-0 space-y-6">
        {error && <div className="text-destructive mb-4 p-3 bg-destructive/10 rounded-lg">{error}</div>}

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleTitleChange}
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Subtitle</label>
          <input
            type="text"
            name="subtitle"
            value={formData.subtitle}
            onChange={handleChange}
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Slug</label>
          <input
            type="text"
            name="slug"
            value={formData.slug}
            onChange={handleChange}
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Meta Description</label>
          <textarea
            name="meta_description"
            value={formData.meta_description}
            onChange={handleChange}
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Category</label>
          <div className="flex gap-2">
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
            >
              <option value="">Select a category</option>
              {fetchedCategories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setShowNewCategoryModal(true)}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 text-sm font-medium"
            >
              Add New
            </button>
          </div>
        </div>

        {showNewCategoryModal && (
          <div className="fixed inset-0 bg-background/80 flex items-center justify-center z-50">
            <div className="bg-card p-6 rounded-lg border border-border md:w-[400px]">
              <h3 className="text-lg font-bold mb-4">Add New Category</h3>
              <input
                type="text"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                placeholder="Enter new category"
              />
              <div className="flex gap-2 mt-4 justify-end">
                <button
                  type="button"
                  onClick={() => setShowNewCategoryModal(false)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md text-sm font-medium"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="space-y-2">
          <div className="flex justify-between items-center mb-2">
            <label className="text-sm font-medium leading-none">Content</label>
            <div className="flex items-center gap-4">
              {lastSaved && (
                <span className="text-xs text-muted-foreground">
                  Last saved: {lastSaved.toLocaleTimeString()}
                </span>
              )}
              <button
                type="button"
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="px-3 py-1 text-sm bg-secondary text-secondary-foreground rounded hover:bg-secondary/80"
              >
                {isPreviewMode ? 'Edit' : 'Preview'}
              </button>
            </div>
          </div>
          {isPreviewMode ? (
            <div
              className="prose dark:prose-invert max-w-none focus:outline-none min-h-[500px] outline-none border border-border rounded-xl bg-card p-8 md:p-12 shadow-sm"
              dangerouslySetInnerHTML={{ __html: formData.content }}
            />
          ) : (
            <RichTextEditor
              content={formData.content}
              onChange={(content) => setFormData((prev) => ({ ...prev, content }))}
              onImageUpload={handleEditorImageUpload}
            />
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Tags</label>
          <input
            type="text"
            value={formData.tags.join(', ')}
            onChange={handleTagInput}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            placeholder="Enter tags, separated by commas"
          />
          <div className="mt-2 flex flex-wrap gap-2">
            {formData.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-xs font-medium flex items-center"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleTagSelect(tag)}
                  className="ml-2 hover:text-primary transition-colors"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Article Image</label>
          <input
            type="file"
            onChange={handleImageChange}
            accept="image/jpeg,image/png,image/gif"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground cursor-pointer"
          />
          {imagePreview && (
            <div className="mt-2">
              <img src={imagePreview} alt="Preview" className="w-32 h-auto rounded-md object-cover" />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Status</label>
          <select
            value={formData.status}
            onChange={(e) => handleStatusChange(e.target.value as 'draft' | 'published' | 'scheduled')}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="scheduled">Scheduled</option>
          </select>
        </div>

        {formData.status === 'scheduled' && (
          <div className="space-y-2">
            <label className="text-sm font-medium leading-none">Scheduled Date</label>
            <input
              type="datetime-local"
              name="scheduled_date"
              value={formData.scheduled_date}
              onChange={handleChange}
              required
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </div>
        )}

        <div className="flex justify-end mt-6 gap-3">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="px-6 py-3 rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground font-medium transition-colors"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isLoading}
            className={`px-6 py-3 rounded-md text-primary-foreground font-medium transition-colors ${isLoading ? 'bg-muted cursor-not-allowed' : 'bg-primary hover:bg-primary/90'
              }`}
          >
            {isLoading ? 'Submitting...' : articleId ? 'Update Article' : 'Create Article'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ArticleForm;