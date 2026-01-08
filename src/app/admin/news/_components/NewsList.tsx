import { useEffect, useState } from "react"
import { format } from "date-fns"
import { Pencil, Trash2, Globe, EyeOff, Loader2, Calendar, Share2, MoreVertical } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"
import Image from "next/image"
import { api } from "@/lib/api"
import { motion, AnimatePresence } from "framer-motion"
import { cn } from "@/lib/utils"
import { useRouter, useSearchParams } from "next/navigation";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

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

interface NewsListProps {
    onEdit?: (item: NewsItem) => void;
    search?: string;
    page?: number;
    status?: string;
}

export default function NewsList({ onEdit, search = '', page = 1, status = '' }: NewsListProps) {
    const [news, setNews] = useState<NewsItem[]>([])
    const [loading, setLoading] = useState(true)
    const [pagination, setPagination] = useState<any>(null) // State for pagination
    const router = useRouter(); // Hook
    const searchParams = useSearchParams();

    const fetchNews = async () => {
        setLoading(true);
        try {
            // Updated API call
            const query = new URLSearchParams({
                limit: '10', // Page size
                page: page.toString(),
                sort: 'created_at',
                order: 'desc',
                ...(search && { search }),
                ...(status && { status })
            });

            const { data } = await api.get(`/news?${query.toString()}`)
            const newsItems = data.data || (Array.isArray(data) ? data : []);
            setNews(newsItems)
            setPagination(data.pagination); // Set pagination
        } catch (error) {
            toast.error("Network synchronization failed")
        } finally {
            setLoading(false)
        }
    }

    // Effect triggers re-fetch when props change (key on parent handles this too, but this is safer)
    useEffect(() => {
        fetchNews()
    }, [search, page, status])

    const handlePageChange = (newPage: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('page', newPage.toString());
        router.replace(`/admin/news?${params.toString()}`, { scroll: false });
    }

    // ... handle delete/publish ...
    const handleDelete = async (id: string) => {
        // ... same code ...
        if (!confirm("Are you sure you want to delete this news item?")) return;
        try {
            await api.delete(`/news/${id}`)
            setNews(news.filter((item) => item.id !== id))
            toast.success("News cycle terminated")
        } catch (error) {
            toast.error("Removal failed")
        }
    }

    const handlePublishToggle = async (id: string, currentStatus: boolean) => {
        // ... same code ...
        try {
            await api.patch(`/news/${id}/publish`, {
                is_published: !currentStatus,
            })
            setNews(news.map((item) => item.id === id ? { ...item, is_published: !currentStatus, published_at: !currentStatus ? new Date().toISOString() : null } : item))
            toast.success(!currentStatus ? "Broadcast active" : "Broadcast paused")
        } catch (error) {
            toast.error("Status transition failed")
        }
    }


    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
                <Loader2 className="h-10 w-10 animate-spin text-accent" />
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground animate-pulse">Syncing Stream</p>
            </div>
        )
    }

    if (news.length === 0) {
        return (
            <div className="text-center py-20 border-2 border-dashed border-border/50 rounded-[2rem]">
                <p className="text-sm font-bold text-muted-foreground italic">No broadcasting history found matching criteria.</p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <AnimatePresence mode="popLayout">
                {news.map((item, index) => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={cn(
                            "group bg-card hover:bg-muted/30 border border-border/50 rounded-2xl p-5 flex flex-col md:flex-row gap-5 items-center justify-between transition-all duration-300 hover:shadow-xl hover:shadow-accent/5",
                            !item.is_published && "opacity-75 border-dashed border-yellow-500/30"
                        )}
                    >
                        {/* Content render... same as before */}
                        <div className="flex gap-5 items-center flex-1 w-full">
                            <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 border border-border/50 shadow-sm">
                                <Image src={item.image_url || "/placeholder.jpg"} alt={item.title} fill className="object-cover transition-transform group-hover:scale-110 duration-500" unoptimized />
                                {!item.is_published && (
                                    <div className="absolute inset-0 bg-yellow-950/40 backdrop-blur-[2px] flex items-center justify-center">
                                        <span className="text-[10px] font-black uppercase tracking-widest text-yellow-500 bg-black/50 px-2 py-1 rounded">Draft</span>
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 space-y-1.5 min-w-0">
                                <div className="flex items-center gap-3">
                                    <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest border-accent/20 bg-accent/5 text-accent px-2 py-0.5 rounded-lg">
                                        {item.category || "General"}
                                    </Badge>
                                    <span className="flex items-center gap-1.5 text-[10px] font-bold text-muted-foreground uppercase tracking-widest border-l border-border/50 pl-3">
                                        <Calendar size={10} />
                                        {format(new Date(item.created_at), "MMM d")}
                                    </span>
                                </div>
                                <h3 className="text-foreground font-black tracking-tight text-lg line-clamp-1 group-hover:text-accent transition-colors">{item.title}</h3>
                                <p className="text-xs text-muted-foreground font-medium line-clamp-1 italic max-w-md">
                                    {item.content}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-border/50">
                            <Button variant={item.is_published ? "outline" : "default"} size="sm" onClick={() => handlePublishToggle(item.id, item.is_published)} className={cn("px-6 h-10 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all", item.is_published ? "border-border/50 hover:bg-accent/10 hover:text-accent" : "bg-accent text-accent-foreground hover:bg-accent/90")}>
                                {item.is_published ? "Retract" : "Publish"}
                            </Button>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-muted shadow-sm">
                                        <MoreVertical size={18} />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2 border-border/50 shadow-2xl">
                                    <DropdownMenuItem className="rounded-xl font-bold gap-3 py-3 cursor-pointer" onClick={() => onEdit && onEdit(item)}>
                                        <Pencil size={16} className="text-accent" /> Edit Update
                                    </DropdownMenuItem>
                                    <DropdownMenuItem className="rounded-xl font-bold gap-3 py-3 cursor-pointer">
                                        <Share2 size={16} className="text-blue-500" /> Share Link
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => handleDelete(item.id)} className="rounded-xl font-bold gap-3 py-3 cursor-pointer text-destructive focus:bg-destructive focus:text-destructive-foreground">
                                        <Trash2 size={16} /> Delete Forever
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </motion.div>
                ))}
            </AnimatePresence>

            {/* Pagination Controls */}
            {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-between pt-6 border-t border-border/50">
                    <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">
                        Page {pagination.page} of {pagination.totalPages}
                    </p>
                    <div className="flex gap-2">
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={pagination.page <= 1}
                            onClick={() => handlePageChange(pagination.page - 1)}
                            className="rounded-xl font-bold border-border/50"
                        >
                            Previous
                        </Button>
                        <Button
                            variant="outline"
                            size="sm"
                            disabled={pagination.page >= pagination.totalPages}
                            onClick={() => handlePageChange(pagination.page + 1)}
                            className="rounded-xl font-bold border-border/50"
                        >
                            Next
                        </Button>
                    </div>
                </div>
            )}
        </div>
    )
}


