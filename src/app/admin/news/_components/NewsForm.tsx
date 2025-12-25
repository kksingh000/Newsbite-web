"use client"

import type React from "react"
import { useState, useEffect, type FormEvent } from "react"
import { api } from "@/lib/api"
import { toast } from "sonner"

interface Category {
  name: string
}

export default function NewsForm() {
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [category, setCategory] = useState("")
  const [isPublished, setIsPublished] = useState(false)
  const [publishedAt, setPublishedAt] = useState("")
  const [imageUrl, setImageUrl] = useState("")
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(false)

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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      let finalImageUrl = imageUrl

      if (imageFile) {
        // 1. Create FormData
        const formData = new FormData()
        formData.append('file', imageFile)

        // 2. Upload to backend proxy
        const { data } = await api.post("/storage/upload", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        })

        // 3. Backend returns the public URL
        finalImageUrl = data.url
      }

      await api.post("/news", {
        title,
        content,
        category,
        is_published: isPublished,
        published_at: isPublished && publishedAt ? publishedAt : undefined,
        image_url: finalImageUrl,
      })

      toast.success("News created successfully!")
      // setTitle("")
      // setContent("")
      // setCategory("")
      // setIsPublished(false)
      // setPublishedAt("")
      // setImageUrl("")
      // setImageFile(null)
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Failed to create news")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="sticky top-8 bg-slate-800 border border-slate-700 rounded-xl shadow-2xl p-6 space-y-6">
      <div>
        <h2 className="text-xl font-bold text-white">Create News Article</h2>
        <p className="text-slate-400 text-sm mt-1">Add a new article to your news feed</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-slate-200 mb-2">
            Title *
          </label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            placeholder="Enter news title"
          />
        </div>

        <div>
          <label htmlFor="content" className="block text-sm font-semibold text-slate-200 mb-2">
            Content *
          </label>
          <textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
            rows={5}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition resize-none"
            placeholder="Enter news content"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-semibold text-slate-200 mb-2">
            Category
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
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
          <label htmlFor="image_url" className="block text-sm font-semibold text-slate-200 mb-2">
            Image URL
          </label>
          <input
            type="url"
            id="image_url"
            value={imageUrl}
            onChange={handleUrlChange}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition disabled:opacity-50"
            placeholder="https://example.com/image.jpg"
            disabled={!!imageFile}
          />
        </div>

        <div>
          <label htmlFor="image_file" className="block text-sm font-semibold text-slate-200 mb-2">
            Upload Image
          </label>
          <input
            type="file"
            id="image_file"
            accept="image/*"
            onChange={handleFileChange}
            className="w-full text-sm text-slate-400 file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-emerald-600 file:text-white hover:file:bg-emerald-700 transition disabled:opacity-50"
            disabled={!!imageUrl}
          />
        </div>

        <div className="pt-2">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="w-4 h-4 rounded bg-slate-700 border border-slate-600 accent-emerald-500 focus:ring-2 focus:ring-emerald-500 transition"
            />
            <span className="text-sm font-medium text-slate-200">Publish now</span>
          </label>
        </div>

        {isPublished && (
          <div className="bg-slate-700/50 border border-slate-600 rounded-lg p-4">
            <label htmlFor="publishedAt" className="block text-sm font-semibold text-slate-200 mb-2">
              Publish Date
            </label>
            <input
              type="datetime-local"
              id="publishedAt"
              value={publishedAt}
              onChange={(e) => setPublishedAt(e.target.value)}
              className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition"
            />
          </div>
        )}

        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 disabled:bg-emerald-600/50 text-white font-semibold rounded-lg transition focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-slate-800"
        >
          {isLoading ? "Creating..." : "Create News"}
        </button>
      </form>
    </div>
  )
}
