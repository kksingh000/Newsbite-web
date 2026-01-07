"use client"

import type React from "react"
import { useState, useEffect, type FormEvent } from "react"
import { api } from "@/lib/api"
import { toast } from "sonner"

interface Category {
  name: string
}

interface NewsFormProps {
  onSuccess?: () => void
  initialData?: any
  onCancel?: () => void
}

export default function NewsForm({ onSuccess, initialData, onCancel }: NewsFormProps) {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [isPublished, setIsPublished] = useState(false)
  const [publishedAt, setPublishedAt] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(false)

  // Initialization for Edit Mode
  useEffect(() => {
    if (initialData) {
      setTitle(initialData.title || "")
      setContent(initialData.content || "")
      setCategory(initialData.category || "")
      setIsPublished(initialData.is_published || false)
      setPublishedAt(initialData.published_at ? new Date(initialData.published_at).toISOString().slice(0, 16) : "")
      setImageUrl(initialData.image_url || "")
    } else {
      // Reset logic if needed or controlled by parent key
      setTitle("")
      setContent("")
      setCategory("")
      setIsPublished(false)
      setPublishedAt("")
      setImageUrl("")
      setImageFile(null)
    }
  }, [initialData])

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories")
        setCategories(data || [])
      } catch (err) {
        toast.error("Failed to load categories")
      }
    }
    fetchCategories()
  }, [])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null
    setImageFile(file)
    if (file) setImageUrl("")
  }

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageUrl(e.target.value)
    if (e.target.value) setImageFile(null)
  }

  const handleSubmit = async (e: FormEvent, forcedPublishState?: boolean) => {
    e.preventDefault()
    setIsLoading(true)

    // Determine final publish state: argument > state > false
    const finalIsPublished = forcedPublishState !== undefined ? forcedPublishState : isPublished;

    try {
      let finalImageUrl = imageUrl

      if (imageFile) {
        const formData = new FormData()
        formData.append('file', imageFile)
        const { data } = await api.post("/storage/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" },
        })
        finalImageUrl = data.url
      }

      const payload = {
        title,
        content,
        category,
        is_published: finalIsPublished,
        published_at: finalIsPublished ? (publishedAt || new Date().toISOString()) : null,
        image_url: finalImageUrl,
      }

      if (initialData?.id) {
        await api.put(`/news/${initialData.id}`, payload)
        toast.success("News updated successfully!")
      } else {
        await api.post("/news", payload)
        toast.success("News created successfully!")
      }

      if (onSuccess) onSuccess()

      // Clear form only if creating
      if (!initialData) {
        setTitle("")
        setContent("")
        setCategory("")
        setIsPublished(false)
        setPublishedAt("")
        setImageUrl("")
        setImageFile(null)
      }

    } catch (err: any) {
      toast.error(err.response?.data?.error || "Failed to save news")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-white">
            {initialData ? "Edit News" : "Create News"}
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            {initialData ? "Update existing news details" : "Add a new article to your news feed"}
          </p>
        </div>
        {initialData && (
          <button onClick={onCancel} className="text-xs bg-slate-700 px-3 py-1 rounded text-white md:hidden">
            Cancel
          </button>
        )}
      </div>

      <form onSubmit={(e) => handleSubmit(e)} className="space-y-5">
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-slate-200 mb-2">Title *</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            placeholder="Enter news title"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-semibold text-slate-200 mb-2">Content *</label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={5}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition resize-none"
            placeholder="Enter news content"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-semibold text-slate-200 mb-2">Category</label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
          >
            <option value="">Select a category</option>
            {categories.map((cat) => (
              <option key={cat.name} value={cat.name}>{cat.name}</option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-200 mb-2">Image</label>
          <div className="flex gap-2">
            <input
              type="url"
              value={imageUrl}
              onChange={handleUrlChange}
              className="flex-1 px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition disabled:opacity-50"
              placeholder="Image URL"
              disabled={!!imageFile}
            />
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-24 text-xs text-transparent file:mr-0 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-emerald-600 file:text-white hover:file:bg-emerald-700 transition disabled:opacity-50 cursor-pointer"
              disabled={!!imageUrl}
            />
          </div>
        </div>

        <div className="pt-2">
          {!initialData && (
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isPublished}
                onChange={(e) => setIsPublished(e.target.checked)}
                className="w-4 h-4 rounded bg-slate-700 border border-slate-600 accent-emerald-500 focus:ring-2 focus:ring-emerald-500 transition"
              />
              <span className="text-sm font-medium text-slate-200">Publish immediately</span>
            </label>
          )}
        </div>

        {isPublished && (
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
            <label htmlFor="publishedAt" className="block text-sm font-semibold text-slate-200 mb-2">Publish Date</label>
            <input
              type="datetime-local"
              id="publishedAt"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 transition"
            />
          </div>
        )}

        <div className="flex gap-3">
          <button
            type="button"
            onClick={(e) => handleSubmit(e, false)}
            disabled={isLoading}
            className="flex-1 py-2.5 px-4 bg-slate-600 hover:bg-slate-500 disabled:opacity-50 text-white font-semibold rounded-lg transition"
          >
            {initialData && !initialData.is_published ? "Update Draft" : "Save as Draft"}
          </button>
          <button
            type="button"
            onClick={(e) => handleSubmit(e, true)}
            disabled={isLoading}
            className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white font-semibold rounded-lg transition shadow-lg shadow-emerald-900/20"
          >
            {initialData ? (initialData.is_published ? "Update & Publish" : "Publish Now") : "Create & Publish"}
          </button>
        </div>
        {initialData && (
          <button
            type="button"
            onClick={onCancel}
            className="w-full text-sm text-slate-400 hover:text-white py-2 transition"
          >
            Cancel Edit
          </button>
        )}
      </form>
    </div>
  )
}
