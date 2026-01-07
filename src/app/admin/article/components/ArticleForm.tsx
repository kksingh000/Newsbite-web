'use client';

import React, { useState, useEffect, ChangeEvent, FormEvent, useRef } from 'react';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { useRouter, useSearchParams } from 'next/navigation';
import { slugify, cn } from '@/lib/utils';
import RichTextEditor from './RichTextEditor';
import { getImageUrl } from '@/lib/image-utils';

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

const ArticleForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    title: '',
    subtitle: '',
    slug: '',
    meta_description: '',
    keywords: '',
    author_name: 'Unknown',
    author_avatar: 'https://ui-avatars.com/api/?name=Newsbite+User&background=random',
    date: new Date().toISOString().split('T')[0],
    read_time: '1 min read',
    category: '',
    content: '',
    tags: [],
    image_url: '',
    image_alt_text: '',
    status: 'draft',
    scheduled_date: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [categories, setCategories] = useState<string[]>(['News', 'Technology', 'Lifestyle']);
  const [availableTags, setAvailableTags] = useState<string[]>(['tech', 'news', 'trending']);
  const [showNewCategoryModal, setShowNewCategoryModal] = useState(false);
  const [newCategory, setNewCategory] = useState('');
  const [isAdmin, setIsAdmin] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const autoSaveInterval = useRef<NodeJS.Timeout | null>(null);

  const router = useRouter();
  const searchParams = useSearchParams();
  const articleId = searchParams.get('id');

  // Fetch user and check admin role
  useEffect(() => {
    const fetchUser = async () => {
      try {
        // Use the backend API to get the current user profile
        const { data: profile } = await api.get('/auth/profile');

        if (!profile || profile.role !== 'admin') {
          // If backend doesn't return role in /auth/me, we might need to fetch it separately
          // but let's assume standard implementation.
          // Fallback: if api call fails (401), catch block handles it.
          // If role is missing/not admin:
          if (profile?.role !== 'ADMIN') {
            setError('Forbidden: Admin access required');
            //  router.push('/admin/dashboard'); // Or login
            return;
          }
        }

        setIsAdmin(true);
        setFormData((prev) => ({
          ...prev,
          author_name: profile.display_name || profile.name || profile.email || 'Unknown',
          author_avatar: profile.avatar_url || 'https://ui-avatars.com/api/?name=Newsbite+User&background=random',
        }));

      } catch (err) {
        // 401 Unauthorized typically
        setError('Unauthorized: Please log in');
        // router.push('/login');
      }
    };
    fetchUser();
  }, [router]);

  // Fetch article if editing
  useEffect(() => {
    if (!articleId) return;

    const fetchArticle = async () => {
      try {
        // Use standard REST path: /articles/:id
        const response = await api.get(`/articles/${articleId}`);
        const article = response.data; // response.data IS the article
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
        console.error('Fetch error:', err);
        const errMsg = err.response?.data?.error || err.message;
        setError(`Failed to fetch article: ${errMsg}`);
        toast.error(`Error fetching article: ${errMsg}`);
      }
    };
    fetchArticle();
  }, [articleId]);

  // Calculate read time
  useEffect(() => {
    const words = formData.content.split(/\s+/).filter(Boolean).length;
    const minutes = Math.ceil(words / 200) || 1;
    setFormData((prev) => ({ ...prev, read_time: `${minutes} min read` }));
  }, [formData.content]);

  // Helper for Image Upload
  const uploadImage = async (file: File): Promise<string> => {
    // 1. Create FormData
    const formData = new FormData();
    formData.append('file', file);

    // 2. Upload to backend proxy
    const { data } = await api.post("/storage/upload", formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    // 3. Backend returns the public URL
    return data.url;
  };

  // Add auto-save functionality
  useEffect(() => {
    if (articleId) {
      autoSaveInterval.current = setInterval(async () => {
        setIsLoading(true);
        setError(null);

        try {
          // Validate required fields (Simplified for auto-save, maybe loose validation?)
          if (!formData.title) return; // Skip if no title

          let image_url = formData.image_url;
          if (imageFile) {
            try {
              image_url = await uploadImage(imageFile);
              // Clear image file so we don't re-upload unless changed
              setImageFile(null);
            } catch (uploadErr: any) {
              console.error("Auto-save image upload failed", uploadErr);
              return; // Stop auto-save if image fails
            }
          }

          const submissionData = {
            title: formData.title,
            subtitle: formData.subtitle,
            slug: formData.slug,
            meta_description: formData.meta_description || undefined,
            keywords: formData.keywords || undefined,
            author_name: formData.author_name,
            author_avatar: formData.author_avatar,
            date: formData.date,
            read_time: formData.read_time,
            category: formData.category,
            content: formData.content,
            tags: formData.tags,
            image_url,
            image_alt_text: formData.image_alt_text || undefined,
            status: formData.status,
            scheduled_date: formData.status === 'scheduled' ? formData.scheduled_date : undefined,
          };

          await api.put(`/articles/${articleId}`, submissionData);

          setLastSaved(new Date());
        } catch (err) {
          console.error('Auto-save failed:', err);
        } finally {
          setIsLoading(false);
        }
      }, 30000); // Auto-save every 30 seconds
    }

    return () => {
      if (autoSaveInterval.current) {
        clearInterval(autoSaveInterval.current);
      }
    };
  }, [articleId, formData, imageFile]); // removed supabase dep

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
      slug: slugify(title), // Always auto-update slug when title changes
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
          // Fake progress for UX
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

  const handleAddCategory = () => {
    if (newCategory && !categories.includes(newCategory)) {
      setCategories((prev) => [...prev, newCategory]);
      setFormData((prev) => ({ ...prev, category: newCategory }));
      setNewCategory('');
      setShowNewCategoryModal(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // if (!isAdmin) return; // Allow submit attempt, API will block if needed or form invalid
    setIsLoading(true);
    setError(null);

    try {
      // Validate required fields
      if (!formData.title) throw new Error('Title is required');
      if (!formData.subtitle) throw new Error('Subtitle is required');
      if (!formData.slug) throw new Error('Slug is required');
      // metadata defaults are fine, author set on load
      //   if (!formData.author_name) throw new Error('Author name is required');
      //   if (!formData.author_avatar) throw new Error('Author avatar is required');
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
        title: formData.title,
        subtitle: formData.subtitle,
        slug: formData.slug,
        meta_description: formData.meta_description || undefined,
        keywords: formData.keywords || undefined,
        author_name: formData.author_name,
        author_avatar: formData.author_avatar,
        date: formData.date,
        read_time: formData.read_time,
        category: formData.category,
        content: formData.content,
        tags: formData.tags,
        image_url,
        image_alt_text: formData.image_alt_text || undefined,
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
        setTimeout(() => router.push('/admin/articles'), 2000);
      }
    } catch (err: any) {
      // Handle axios error or standard error
      const message = err.response?.data?.error || err.message || 'Failed to submit article';
      setError(message);
      if (!e.defaultPrevented) {
        toast.error(message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  // Replace the content textarea with RichTextEditor
  // New handler for RichTextEditor image uploads
  const handleEditorImageUpload = async (file: File): Promise<string> => {
    return await uploadImage(file);
  };

  if (error && !isAdmin) {
    return (
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex items-center justify-center">
        <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md text-red-500">{error}</div>
      </div>
    );
  }

  return (
    <div className="bg-card w-full">
      <form onSubmit={handleSubmit} className="bg-card text-card-foreground p-0 space-y-6">
        {error && <div className="text-destructive mb-4">{error}</div>}

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleTitleChange}
            required
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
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
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Meta Description</label>
          <textarea
            name="meta_description"
            value={formData.meta_description}
            onChange={handleChange}
            className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Keywords</label>
          <input
            type="text"
            name="keywords"
            value={formData.keywords}
            onChange={handleChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="">Select a category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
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
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                placeholder="Enter new category"
              />
              <div className="flex gap-2 mt-4 justify-end">
                <button
                  type="button"
                  onClick={() => setShowNewCategoryModal(false)}
                  className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/80 text-sm font-medium"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleAddCategory}
                  className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 text-sm font-medium"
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
              className="prose dark:prose-invert max-w-none p-4 border border-input rounded-lg min-h-[300px] bg-background text-foreground"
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
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
          <div className="mt-2">
            <p className="text-xs text-muted-foreground mb-2">Suggested tags:</p>
            <div className="flex flex-wrap gap-2">
              {availableTags
                .filter((tag) => !formData.tags.includes(tag))
                .map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => handleTagSelect(tag)}
                    className="px-3 py-1 bg-muted text-muted-foreground rounded-full text-xs hover:bg-muted/80"
                  >
                    {tag}
                  </button>
                ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Article Image</label>
          <input
            type="file"
            onChange={handleImageChange}
            accept="image/jpeg,image/png,image/gif"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-pointer"
          />
          {uploadProgress > 0 && uploadProgress < 100 && (
            <div className="mt-2 w-full bg-secondary rounded-full h-2.5">
              <div
                className="bg-primary h-2.5 rounded-full"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
          {imagePreview && (
            <div className="mt-2">
              <img src={imagePreview} alt="Preview" className="w-32 h-auto rounded-md object-cover" />
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium leading-none">Image Alt Text</label>
          <input
            type="text"
            name="image_alt_text"
            value={formData.image_alt_text}
            onChange={handleChange}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          />
        </div>

        <div className="mt-8 mb-6 border-t border-border pt-6">
          <h3 className="text-lg font-semibold mb-4">Publishing Options</h3>
          <div className="mb-4 space-y-2">
            <label className="text-sm font-medium leading-none">Status</label>
            <select
              value={formData.status}
              onChange={(e) => handleStatusChange(e.target.value as 'draft' | 'published' | 'scheduled')}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="scheduled">Scheduled</option>
            </select>
          </div>
          {formData.status === 'scheduled' && (
            <div className="mb-4 space-y-2">
              <label className="text-sm font-medium leading-none">Scheduled Date</label>
              <input
                type="datetime-local"
                name="scheduled_date"
                value={formData.scheduled_date}
                onChange={handleChange}
                required
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              />
            </div>
          )}
        </div>

        <div className="flex justify-end mt-6">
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