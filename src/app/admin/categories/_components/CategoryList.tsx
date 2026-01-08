"use client"

import { useState, useEffect } from "react"
import { Trash2, Edit2, Check, X, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

interface Category {
  id: string
  name: string
  created_at: string
  _count?: {
    news: number
  }
}

export default function CategoryList() {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)
  const [editName, setEditName] = useState("")
  const [isSaving, setIsSaving] = useState(false)
  const [isDeleting, setIsDeleting] = useState<string | null>(null)

  const fetchCategories = async () => {
    setIsLoading(true)
    setError(null)

    try {
      const response = await fetch("/api/categories")
      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to fetch categories")
      }

      const data = await response.json()
      setCategories(data)
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchCategories()
  }, [])

  const handleEdit = (category: Category) => {
    setEditingCategory(category)
    setEditName(category.name)
  }

  const handleCancelEdit = () => {
    setEditingCategory(null)
    setEditName("")
  }

  const handleUpdate = async (id: string) => {
    setIsSaving(true)
    try {
      const response = await fetch("/api/categories", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ id, name: editName }),
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to update category")
      }

      const updatedCategory = await response.json()
      setCategories(categories.map((cat) => (cat.id === id ? { ...updatedCategory, _count: cat._count } : cat)))
      setEditingCategory(null)
      setEditName("")
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsSaving(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category? This action cannot be undone.")) {
      return
    }

    setIsDeleting(id)
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: "DELETE",
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || "Failed to delete category")
      }

      setCategories(categories.filter((cat) => cat.id !== id))
    } catch (error) {
      setError(error instanceof Error ? error.message : "An error occurred")
    } finally {
      setIsDeleting(null)
    }
  }

  if (isLoading) {
    return (
      <div className="p-12 flex flex-col items-center justify-center">
        <Loader2 className="h-8 w-8 text-accent animate-spin mb-3" />
        <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest">Architecting Categories...</p>
      </div>
    )
  }

  return (
    <div className="w-full">
      {error && (
        <div className="m-6 p-4 bg-destructive/10 border border-destructive/20 rounded-2xl text-destructive text-xs font-bold">
          {error}
        </div>
      )}

      {categories.length === 0 && !error ? (
        <div className="px-6 py-20 text-center">
          <div className="inline-flex items-center justify-center h-16 w-16 rounded-[2rem] bg-muted/50 mb-6 group-hover:bg-accent/10 transition-colors">
            <Loader2 className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground">No categories yet</h3>
          <p className="mt-2 text-xs font-bold text-muted-foreground/40 italic">The news taxonomy is currently empty.</p>
        </div>
      ) : (
        <div className="overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border/10">
                <th className="px-8 py-5 text-left text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.2em]">Category Name</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.2em]">Volume</th>
                <th className="px-8 py-5 text-left text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.2em]">Created Date</th>
                <th className="px-8 py-5 text-right text-[10px] font-black text-muted-foreground/60 uppercase tracking-[0.2em]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/5">
              {categories.map((category) => (
                <tr key={category.id} className="group hover:bg-muted/30 transition-all duration-300">
                  <td className="px-8 py-6">
                    {editingCategory?.id === category.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full max-w-xs px-4 py-2 bg-background border border-accent/30 rounded-xl text-foreground text-sm font-bold focus:outline-none focus:ring-4 focus:ring-accent/5 transition-all"
                        placeholder="Enter category name"
                        autoFocus
                      />
                    ) : (
                      <div className="flex items-center gap-4">
                        <div className={cn(
                          "h-2 w-2 rounded-full",
                          (category._count?.news || 0) > 0 ? "bg-accent shadow-[0_0_10px_rgba(var(--accent),0.5)]" : "bg-muted-foreground/30"
                        )}></div>
                        <span className="font-bold text-foreground tracking-tight text-lg">{category.name}</span>
                        {(category._count?.news || 0) > 0 && (
                          <span className="px-2 py-0.5 bg-accent/10 text-accent text-[8px] font-black uppercase rounded-full border border-accent/20">Active</span>
                        )}
                      </div>
                    )}
                  </td>
                  <td className="px-8 py-6">
                    <div className="flex flex-col">
                      <span className="text-xl font-black text-foreground tracking-tighter">
                        {category._count?.news || 0}
                      </span>
                      <span className="text-[8px] font-bold text-muted-foreground uppercase">Articles Indexed</span>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      {new Date(category.created_at).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    {editingCategory?.id === category.id ? (
                      <div className="flex items-center justify-end gap-3">
                        <button
                          onClick={() => handleUpdate(category.id)}
                          disabled={isSaving}
                          className="p-2 bg-green-500/10 hover:bg-green-500/20 text-green-600 rounded-xl transition-all disabled:opacity-50"
                          title="Save"
                        >
                          {isSaving ? <Loader2 className="h-5 w-5 animate-spin" /> : <Check className="h-5 w-5" />}
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          disabled={isSaving}
                          className="p-2 bg-muted hover:bg-muted-foreground/10 text-muted-foreground rounded-xl transition-all"
                          title="Cancel"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </div>
                    ) : (
                      <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-x-2 group-hover:translate-x-0">
                        <button
                          onClick={() => handleEdit(category)}
                          className="px-4 py-2 bg-muted/80 hover:bg-accent hover:text-accent-foreground text-foreground text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 transform active:scale-95 flex items-center gap-2 border border-border/50 shadow-sm"
                        >
                          <Edit2 className="h-3 w-3" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(category.id)}
                          disabled={isDeleting === category.id}
                          className="px-4 py-2 bg-destructive/5 hover:bg-destructive/10 text-destructive text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 transform active:scale-95 flex items-center gap-2 border border-destructive/20 shadow-sm"
                        >
                          {isDeleting === category.id ? (
                            <Loader2 className="h-3 w-3 animate-spin" />
                          ) : (
                            <Trash2 className="h-3 w-3" />
                          )}
                          Remove
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
