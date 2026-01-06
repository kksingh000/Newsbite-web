"use client"

import * as React from "react"
import useSWR from "swr"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense } from "react"
import dynamic from "next/dynamic"

import { Filters, FiltersBar } from "./_components/filters-bar"
import { Article, ArticleCard } from "./_components/article-card"
import { Pagination } from "./_components/pagination"

// Lazy load SourceChart
const SourceChart = dynamic(() => import("./_components/source-chart").then(mod => mod.SourceChart), {
    loading: () => <div className="h-56 w-full animate-pulse bg-muted rounded-lg" />,
    ssr: false
})

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

function NewsPageContent() {
    const router = useRouter()
    const params = useSearchParams()

    const [filters, setFilters] = React.useState<Filters>({
        q: params.get("q") || "",
        category: params.get("category") || "",
        source: params.get("source") || "",
        sort: (params.get("sort") as Filters["sort"]) || "newest",
        pageSize: Number(params.get("pageSize")) || 24,
        includeDefault: (params.get("includeDefault") || "true") === "true",
        customApi: params.get("customApi") || "",
    })
    const [page, setPage] = React.useState<number>(Number(params.get("page")) || 1)

    // State for LIVE RSS data
    const [articles, setArticles] = React.useState<Article[]>([])
    const [isLoading, setIsLoading] = React.useState(true)
    const [error, setError] = React.useState<string | null>(null)
    const [refreshing, setRefreshing] = React.useState(false)

    // Sync URL with filters
    React.useEffect(() => {
        const sp = new URLSearchParams()
        if (filters.q) sp.set("q", filters.q)
        if (filters.category) sp.set("category", filters.category)
        if (filters.source) sp.set("source", filters.source)
        if (filters.sort) sp.set("sort", filters.sort)
        if (filters.pageSize) sp.set("pageSize", String(filters.pageSize))
        if (!filters.includeDefault) sp.set("includeDefault", "false")
        if (filters.customApi) sp.set("customApi", filters.customApi)
        if (page !== 1) sp.set("page", String(page))
        const qs = sp.toString()
        window.history.replaceState(null, "", qs ? `?${qs}` : window.location.pathname)
    }, [filters, page])

    // Fetch Live Feeds Function
    const fetchLiveFeeds = React.useCallback(async () => {
        setRefreshing(true)
        setError(null)
        try {
            const res = await fetch(`${API_URL}/admin/news-review/live-feeds`, {
                method: 'GET',
                credentials: 'include'
            });
            if (!res.ok) throw new Error("Failed to fetch feeds");
            const data = await res.json();
            if (data.articles) {
                setArticles(data.articles);
            }
        } catch (e) {
            console.error(e);
            setError("Failed to load live feeds");
        } finally {
            setRefreshing(false)
            setIsLoading(false)
        }
    }, [])

    // Initial Fetch on Mount
    React.useEffect(() => {
        fetchLiveFeeds()
    }, [fetchLiveFeeds])

    // Client-side Filtering & Pagination
    const filteredArticles = React.useMemo(() => {
        let filtered = [...articles]

        // Filter by Query
        if (filters.q) {
            const q = filters.q.toLowerCase()
            filtered = filtered.filter(a =>
                a.title?.toLowerCase().includes(q) ||
                a.description?.toLowerCase().includes(q) ||
                a.source?.name?.toLowerCase().includes(q)
            )
        }

        // Filter by Category
        if (filters.category) {
            filtered = filtered.filter(a => a.category?.toLowerCase() === filters.category.toLowerCase())
        }

        // Filter by Source
        if (filters.source) {
            filtered = filtered.filter(a => a.source?.name === filters.source)
        }

        // Sort
        filtered.sort((a, b) => {
            const dateA = new Date(a.publishedAt || 0).getTime()
            const dateB = new Date(b.publishedAt || 0).getTime()
            if (filters.sort === 'oldest') return dateA - dateB
            return dateB - dateA // newest
        })

        return filtered
    }, [articles, filters])

    const total = filteredArticles.length
    const paginatedArticles = filteredArticles.slice((page - 1) * filters.pageSize, page * filters.pageSize)

    // Derive Stats from loaded articles
    const availableSources = React.useMemo(() => {
        const sources = new Set(articles.map(a => a.source?.name).filter(Boolean))
        return Array.from(sources)
    }, [articles])

    const sourceCounts = React.useMemo(() => {
        const counts: Record<string, number> = {}
        articles.forEach(a => {
            const name = a.source?.name || 'Unknown'
            counts[name] = (counts[name] || 0) + 1
        })
        return Object.entries(counts)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value)
    }, [articles])


    const [selected, setSelected] = React.useState<Article[]>([])

    const toggleSelect = (article: Article) => {
        setSelected((curr) => {
            const exists = curr.find((a) => a.url === article.url)
            if (exists) return curr.filter((a) => a.url !== article.url)
            if (curr.length >= 5) {
                alert("You can only select up to 5 articles.")
                return curr
            }
            return [...curr, article]
        })
    }

    const goToSummarize = async () => {
        if (selected.length === 0) return

        try {
            const res = await fetch(`${API_URL}/admin/news-review/draft`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ articles: selected }),
                credentials: 'include'
            });
            const data = await res.json();

            if (data.articles) {
                localStorage.setItem("selectedArticles", JSON.stringify(data.articles))
                router.push("/admin/news-review/summarize")
            } else {
                alert("Failed to prepare articles for summarization");
            }
        } catch (e) {
            console.error(e);
            alert("Error preparing drafts");
        }
    }

    return (
        <main className="mx-auto max-w-6xl p-6">
            <header className="mb-6">
                <h1 className="text-3xl font-bold">News Review Dashboard</h1>
                <p className="text-sm text-muted-foreground">
                    Live RSS Feeds. Select to draft and summarize.
                </p>
            </header>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <FiltersBar
                        availableSources={availableSources}
                        value={filters}
                        onChange={(f) => {
                            setFilters(f)
                            setPage(1)
                        }}
                    />
                </div>
                <div>
                    <SourceChart data={sourceCounts} />
                </div>
            </div>

            <section className="mt-6 flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                    {isLoading ? "Fetching live feeds..." : error ? <span className="text-red-500">{error}</span> : `${total} articles found`}
                </div>

                <div className="flex items-center gap-3">
                    <button
                        onClick={fetchLiveFeeds}
                        disabled={refreshing}
                        className="rounded-md border border-input bg-background px-4 py-2 text-sm hover:bg-accent hover:text-accent-foreground disabled:opacity-50"
                    >
                        {refreshing ? "Refreshing..." : "Refresh Feeds"}
                    </button>
                    <button
                        onClick={goToSummarize}
                        className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                        disabled={selected.length === 0}
                    >
                        Continue to Summarize ({selected.length}/5)
                    </button>
                </div>
            </section>

            <section className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {isLoading && articles.length === 0 ? (
                    <div className="col-span-full py-12 text-center text-muted-foreground">
                        Loading live feeds...
                    </div>
                ) : paginatedArticles.map((article: Article, index: number) => (
                    <ArticleCard
                        key={`${article.url}-${index}`}
                        article={article}
                        checked={!!selected.find((a) => a.url === article.url)}
                        onToggle={() => toggleSelect(article)}
                    />
                ))}
            </section>

            <div className="mt-6 flex items-center justify-center">
                <Pagination total={total} page={page} pageSize={filters.pageSize} onPageChange={setPage} />
            </div>
        </main>
    )
}

export default function NewsPage() {
    return (
        <Suspense fallback={<div>Loading page…</div>}>
            <NewsPageContent />
        </Suspense>
    )
}
