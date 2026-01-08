"use client"

import type React from "react"

import { useState } from "react"
import { Plus, Loader2 } from "lucide-react"
import { api } from "@/lib/api"

interface CategoryFormProps {
  onCategoryAdded: () => void
}

export default function CategoryForm({ onCategoryAdded }: CategoryFormProps) {
  const [name, setName] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    setSuccess(false)

    try {
      // Use api instance to ensure baseURL and credentials (cookies) are used
      const response = await api.post("/categories", { name });
      const category = response.data;

      // if (!response.ok) handled by axios interceptor/catch block

      setName("")
      setSuccess(true)
      setTimeout(() => setSuccess(false), 2000)
      onCategoryAdded()
    } catch (error: any) {
      // Axios error handling
      const message = error.response?.data?.error || error.message || "An error occurred";
      setError(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="p-4 bg-destructive/10 border border-destructive/20 rounded-2xl backdrop-blur">
          <p className="text-sm font-bold text-destructive">{error}</p>
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-2xl backdrop-blur">
          <p className="text-sm font-bold text-green-600 dark:text-green-400">Category created successfully!</p>
        </div>
      )}

      <div className="space-y-3">
        <label htmlFor="name" className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground ml-1">
          Category Name <span className="text-accent">*</span>
        </label>
        <div className="relative group">
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-6 py-4 bg-background border border-border/50 rounded-2xl text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-accent/50 focus:ring-4 focus:ring-accent/5 transition-all duration-300 font-medium"
            placeholder="e.g. Technology, Politics, Sports"
            required
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-accent text-accent-foreground disabled:opacity-50 disabled:cursor-not-allowed font-black uppercase tracking-widest text-xs rounded-2xl transition-all duration-300 shadow-xl shadow-accent/20 hover:shadow-accent/40 active:scale-[0.98]"
      >
        {isSubmitting ? (
          <Loader2 className="h-5 w-5 animate-spin" />
        ) : (
          <Plus className="h-5 w-5" />
        )}
        {isSubmitting ? "Processing..." : "Register Category"}
      </button>

      <p className="text-[10px] font-bold text-muted-foreground/60 text-center uppercase tracking-tighter">
        Finalize selection to update the global news stream
      </p>
    </form>
  )
}
