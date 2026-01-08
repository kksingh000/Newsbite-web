"use client"

import { useEffect, useState } from "react"
import { useCategories } from "@/hooks/use-categories"

interface Article {
    title: string
    description: string
    url: string
    urlToImage: string | null
    source?: { name?: string }
}

interface Summary {
    title: string
    source: string
    summary: string
    approved?: boolean
}

export default function SummarizePage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [summaries, setSummaries] = useState<Summary[]>([])
    const [loading, setLoading] = useState(false)
    const [engine, setEngine] = useState<"openai" | "huggingface">("openai")

    useEffect(() => {
        try {
            const stored = localStorage.getItem("selectedArticles")
            if (stored) setArticles(JSON.parse(stored))
        } catch { }
    }, [])

    const summarize = async () => {
        if (articles.length === 0) return
        setLoading(true)
        try {
            const res = await fetch(engine === "openai" ? "/api/news-review/summarize" : "/api/news-review/hf-summarize", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ articles }),
            })
            const data = await res.json()

            if (engine === "openai") {
                const text: string = data.summaries || ""
                const parsed = text
                    .split(/\n+/)
                    .filter((line: string) => /^\d+\.\s*/.test(line.trim()))
                    .map((line: string) => line.replace(/^\d+\.\s*/, "").trim())
                    .map((s: string, i: number) => ({
                        title: articles[i]?.title || `Article ${i + 1}`,
                        source: articles[i]?.source?.name || "Unknown",
                        summary: s,
                    }))
                setSummaries(parsed)
            } else {
                const arr: string[] = Array.isArray(data.summaries) ? data.summaries : []
                const parsed = arr.map((s: string, i: number) => ({
                    title: articles[i]?.title || `Article ${i + 1}`,
                    source: articles[i]?.source?.name || "Unknown",
                    summary: s,
                }))
                setSummaries(parsed)
            }
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const approveSummary = async (s: Summary, article?: Article) => {
        try {
            const res = await fetch("/api/news-review/post-to-x", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ summary: s.summary, url: article?.url }),
            })
            const data = await res.json()
            if (data?.url) window.open(data.url, "_blank")
        } catch (e) {
            const url = `https://x.com/intent/tweet?text=${encodeURIComponent(`📰 ${s.summary} #NewsBite`)}`
            window.open(url, "_blank")
        }

        setSummaries((prev) => prev.map((x) => (x.title === s.title ? { ...x, approved: true } : x)))
    }

    const rejectSummary = (s: Summary) => {
        setSummaries((prev) => prev.filter((x) => x.title !== s.title))
    }

    const [publishModal, setPublishModal] = useState<{ type: 'news' | 'article', summary: Summary, article: Article } | null>(null)
    const { categories } = useCategories() // Use the hook
    const [publishData, setPublishData] = useState<any>({})

    const openPublishModal = (type: 'news' | 'article', s: Summary, a: Article) => {
        setPublishModal({ type, summary: s, article: a })
        setPublishData({
            title: s.title,
            content: s.summary,
            imageUrl: a.urlToImage,
            category: categories.length > 0 ? categories[0].name : "", // Default to first available category
            subtitle: type === 'article' ? s.summary : undefined,
            authorName: type === 'article' ? "Newsbite" : undefined,
            isDraft: true, // Default to Draft (true). Checkbox will be unchecked.
        })
    }

    const handlePublish = async () => {
        if (!publishModal) return
        setLoading(true)
        const endpoint = publishModal.type === 'news' ? '/api/news-review/publish/news' : '/api/news-review/publish/article'

        try {
            const payload = {
                ...publishData,
                sourceUrl: publishModal.article.url,
                is_published: !publishData.isDraft,
                status: publishData.isDraft ? 'draft' : 'published'
            }

            const res = await fetch(endpoint, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })
            if (res.ok) {
                alert(`Published as ${publishModal.type} successfully!`)
                setPublishModal(null)
            } else {
                alert("Failed to publish.")
            }
        } catch (e) {
            console.error(e)
            alert("Error publishing.")
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="mx-auto max-w-4xl p-6 relative">
            <header className="mb-6">
                <h1 className="text-3xl font-bold">Review & Approve Summaries</h1>
                <p className="text-sm text-muted-foreground">Generate tweet-length summaries and send approved ones to X, or publish to Newsbite.</p>
            </header>

            {/* ... Filters ... */}
            {summaries.length === 0 && (
                <section className="mb-6 flex gap-6 rounded-lg border bg-card p-4">
                    <label className="flex items-center gap-2 text-sm">
                        <input type="radio" checked={engine === "openai"} onChange={() => setEngine("openai")} />
                        OpenAI (AI SDK)
                    </label>
                    <label className="flex items-center gap-2 text-sm">
                        <input type="radio" checked={engine === "huggingface"} onChange={() => setEngine("huggingface")} />
                        Hugging Face style
                    </label>
                </section>
            )}

            {summaries.length === 0 && (
                <section className="space-y-4">
                    {articles.map((a, i) => (
                        <article key={i} className="rounded border bg-card p-4 shadow-sm">
                            <h2 className="text-lg font-semibold text-balance">{a.title}</h2>
                            <p className="text-xs text-muted-foreground">{a.source?.name}</p>
                            {a.description && <p className="mt-2 text-sm leading-relaxed">{a.description}</p>}
                        </article>
                    ))}
                </section>
            )}

            {articles.length > 0 && summaries.length === 0 && (
                <div className="mt-6">
                    <button
                        onClick={summarize}
                        disabled={loading}
                        className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground disabled:opacity-50"
                    >
                        {loading ? `Summarizing with ${engine}…` : `Generate Summaries with ${engine}`}
                    </button>
                </div>
            )}

            {summaries.length > 0 && (
                <section className="mt-6 space-y-4">
                    {summaries.map((s, i) => (
                        <article key={i} className={`rounded border p-4 shadow-sm ${s.approved ? "bg-green-50" : "bg-card"}`}>
                            <h3 className="text-lg font-semibold">{s.title}</h3>
                            <p className="text-xs text-muted-foreground">{s.source}</p>
                            <p className="mt-2">{s.summary}</p>

                            <div className="mt-4 flex flex-wrap gap-2">
                                {!s.approved && (
                                    <>
                                        <button
                                            onClick={() => approveSummary(s, articles[i])}
                                            className="rounded-md bg-blue-600 px-3 py-1 text-sm text-white"
                                        >
                                            Post to X
                                        </button>
                                        <button
                                            onClick={() => openPublishModal('news', s, articles[i])}
                                            className="rounded-md bg-green-600 px-3 py-1 text-sm text-white"
                                        >
                                            Publish as News
                                        </button>
                                        <button
                                            onClick={() => openPublishModal('article', s, articles[i])}
                                            className="rounded-md bg-purple-600 px-3 py-1 text-sm text-white"
                                        >
                                            Publish as Article
                                        </button>
                                        <button onClick={() => rejectSummary(s)} className="rounded-md border px-3 py-1 text-sm">
                                            Reject
                                        </button>
                                    </>
                                )}
                            </div>
                        </article>
                    ))}
                </section>
            )}

            {/* Publishing Modal */}
            {publishModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                    <div className="w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-xl bg-background p-6 shadow-2xl border bg-white">
                        <header className="mb-6 border-b pb-4">
                            <h2 className="text-2xl font-bold capitalize">Publish to {publishModal.type}</h2>
                            <p className="text-sm text-gray-500">Review and edit the content before publishing.</p>
                        </header>

                        <div className="space-y-6">
                            <div className="grid gap-2">
                                <label className="text-sm font-semibold">Title</label>
                                <input
                                    className="w-full rounded-md border p-3 focus:ring-2 focus:ring-black focus:outline-none"
                                    placeholder="Enter a catchy title..."
                                    value={publishData.title}
                                    onChange={e => setPublishData({ ...publishData, title: e.target.value })}
                                />
                                <p className="text-xs text-gray-400 text-right">{publishData.title?.length || 0} chars</p>
                            </div>

                            {publishModal.type === 'article' && (
                                <div className="grid gap-2">
                                    <label className="text-sm font-semibold">Subtitle</label>
                                    <input
                                        className="w-full rounded-md border p-3 focus:ring-2 focus:ring-black focus:outline-none"
                                        placeholder="Add a subtitle..."
                                        value={publishData.subtitle || ''}
                                        onChange={e => setPublishData({ ...publishData, subtitle: e.target.value })}
                                    />
                                </div>
                            )}

                            <div className="grid gap-2">
                                <label className="text-sm font-semibold">
                                    {publishModal.type === 'news' ? 'Content (Summary)' : 'Context / Initial Content'}
                                </label>
                                <textarea
                                    className="w-full rounded-md border p-3 h-40 focus:ring-2 focus:ring-black focus:outline-none leading-relaxed"
                                    value={publishData.content}
                                    onChange={e => setPublishData({ ...publishData, content: e.target.value })}
                                />
                                <p className="text-xs text-gray-400 text-right">
                                    {(publishData.content?.match(/\S+/g) || []).length} words (Target: 60-70)
                                </p>
                                {publishModal.type === 'article' && (
                                    <p className="text-xs text-blue-600 bg-blue-50 p-2 rounded">
                                        ✨ AI will automatically expand this into a long-form article with SEO tags upon publishing.
                                    </p>
                                )}
                            </div>

                            {/* Draft / Publish Toggle */}
                            <div className="flex items-center gap-2 mb-4">
                                <label className="text-sm font-semibold flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={!publishData.isDraft}
                                        onChange={(e) => setPublishData({ ...publishData, isDraft: !e.target.checked })}
                                        className="w-4 h-4 accent-black"
                                    />
                                    Publish immediately
                                    <span className="text-xs font-normal text-muted-foreground ml-1">(Uncheck to save as Draft)</span>
                                </label>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="grid gap-2">
                                    <label className="text-sm font-semibold">Category</label>
                                    <select
                                        className="w-full rounded-md border p-3 focus:ring-2 focus:ring-black focus:outline-none bg-background"
                                        value={publishData.category}
                                        onChange={e => setPublishData({ ...publishData, category: e.target.value })}
                                    >
                                        <option value="">Select a category</option>
                                        {categories.map((cat) => (
                                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {publishModal.type === 'article' && (
                                    <div className="grid gap-2">
                                        <label className="text-sm font-semibold">Author Name</label>
                                        <input
                                            className="w-full rounded-md border p-3 focus:ring-2 focus:ring-black focus:outline-none"
                                            value={publishData.authorName || ''}
                                            onChange={e => setPublishData({ ...publishData, authorName: e.target.value })}
                                        />
                                    </div>
                                )}
                            </div>

                            {publishData.imageUrl && (
                                <div>
                                    <p className="text-sm font-semibold mb-2">Image Preview</p>
                                    <div className="relative aspect-video w-full rounded-lg overflow-hidden border bg-gray-100">
                                        <img src={publishData.imageUrl} alt="Preview" className="h-full w-full object-cover" />
                                    </div>
                                </div>
                            )}
                        </div>

                        <div className="mt-8 flex justify-end gap-3 border-t pt-4">
                            <button
                                onClick={() => setPublishModal(null)}
                                className="rounded-lg px-6 py-2 border hover:bg-gray-100 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={handlePublish}
                                disabled={loading}
                                className="rounded-lg px-6 py-2 bg-black text-white hover:bg-gray-800 disabled:opacity-50 transition-colors shadow-lg"
                            >
                                {loading ? 'Processing...' : (
                                    publishData.isDraft ? 'Save as Draft' : `Confirm & Publish ${publishModal.type === 'article' ? '(Auto-Generate)' : ''}`
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    )
}


