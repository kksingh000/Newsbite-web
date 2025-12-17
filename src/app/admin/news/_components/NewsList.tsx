"use client"

import { useEffect, useState } from "react"
import { format } from "date-fns"
import { Pencil, Trash2, Globe, EyeOff, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import Image from "next/image"
import { api } from "@/lib/api"

interface NewsItem {
    id: string
    title: string
    content: string
    category: string
    image_url: string | null
    is_published: boolean
    published_at: string | null
    created_at: string
}

export default function NewsList() {
    const [news, setNews] = useState<NewsItem[]>([])
    const [loading, setLoading] = useState(true)

    const fetchNews = async () => {
        try {
            const { data } = await api.get("/news")
            // Check response structure
            const newsItems = data.data || data;
            setNews(Array.isArray(newsItems) ? newsItems : [])
        } catch (error) {
            toast.error("Failed to fetch news")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchNews()
    }, [])

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this news?")) return

        try {
            await api.delete(`/news/${id}`)
            setNews(news.filter((item) => item.id !== id))
            toast.success("News deleted successfully")
        } catch (error) {
            toast.error("Failed to delete news")
        }
    }

    const handlePublishToggle = async (id: string, currentStatus: boolean) => {
        try {
            await api.patch(`/news/${id}/publish`, {
                is_published: !currentStatus,
            })

            setNews(
                news.map((item) =>
                    item.id === id
                        ? {
                            ...item,
                            is_published: !currentStatus,
                            published_at: !currentStatus ? new Date().toISOString() : null,
                        }
                        : item,
                ),
            )
            toast.success(currentStatus ? "News unpublished" : "News published")
        } catch (error) {
            toast.error("Failed to update status")
        }
    }

    if (loading) {
        return (
            <div className="flex justify-center py-8">
                <Loader2 className="h-8 w-8 animate-spin text-slate-400" />
            </div>
        )
    }

    if (news.length === 0) {
        return (
            <div className="text-center py-8 text-slate-400 bg-slate-900/50 rounded-lg border border-slate-800">
                No news articles found. Create one above!
            </div>
        )
    }

    return (
        <div className="grid gap-4">
            {news.map((item) => (
                <div
                    key={item.id}
                    className="bg-slate-900/50 border border-slate-800 rounded-lg p-4 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between transition-all hover:border-slate-700"
                >
                    <div className="flex gap-4 items-center flex-1">
                        {item.image_url && (
                            <div className="relative w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
                                <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                            </div>
                        )}
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <Badge variant="outline" className="border-slate-700 text-slate-300">
                                    {item.category || "Uncategorized"}
                                </Badge>
                                <div className={`p-1.5 rounded-full ${item.is_published ? "bg-green-500/10" : "bg-yellow-500/10"}`}>
                                    {item.is_published ? (
                                        <Globe className="h-3 w-3 text-green-500" />
                                    ) : (
                                        <EyeOff className="h-3 w-3 text-yellow-500" />
                                    )}
                                </div>
                            </div>
                            <h3 className="text-white font-medium line-clamp-1">{item.title}</h3>
                            <p className="text-sm text-slate-400">
                                {format(new Date(item.created_at), "MMM d, yyyy")}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handlePublishToggle(item.id, item.is_published)}
                            className="flex-1 md:flex-none border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                        >
                            {item.is_published ? "Unpublish" : "Publish"}
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
                        >
                            <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleDelete(item.id)}
                            className="border-slate-700 text-red-500 hover:bg-red-950 hover:text-red-400 hover:border-red-900"
                        >
                            <Trash2 className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    )
}
