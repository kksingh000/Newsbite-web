"use client"

import { useEffect, useState } from "react"

interface Article {
    id?: string
    title: string
    description: string
    url: string
    urlToImage: string | null
    source?: { name?: string }
    summary?: string
}

interface Summary {
    title: string
    source: string
    summary: string
    approved?: boolean
    published?: boolean
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api"

export default function SummarizePage() {
    const [articles, setArticles] = useState<Article[]>([])
    const [summaries, setSummaries] = useState<Summary[]>([])
    const [loading, setLoading] = useState(false)
    const [engine, setEngine] = useState<"openai" | "huggingface">("openai")

    useEffect(() => {
        try {
            const stored = localStorage.getItem("selectedArticles")
            if (stored) {
                const parsed = JSON.parse(stored)
                setArticles(parsed)
                // Pre-fill summaries if they exist in valid form
                if (Array.isArray(parsed)) {
                    const existing = parsed.filter((a: Article) => a.summary).map((a: Article) => ({
                        title: a.title,
                        source: a.source?.name || "Unknown",
                        summary: a.summary! // Asserting summary exists due to filter
                    }))
                    if (existing.length > 0) setSummaries(existing)
                }
            }
        } catch { }
    }, [])

    const summarize = async () => {
        if (articles.length === 0) return
        setLoading(true)
        try {
            // Process sequentially or parallel
            const results: Summary[] = []

            for (const article of articles) {
                if (article.id) {
                    const res = await fetch(`${API_URL}/admin/news-review/news/${article.id}/summarize`, {
                        method: "POST",
                        credentials: "include"
                    })
                    const data = await res.json()
                    if (data.summary) {
                        results.push({
                            title: article.title,
                            source: article.source?.name || "Unknown",
                            summary: data.summary
                        })
                    }
                } else {
                    // Fallback for non-ID articles? Should be avoided in this flow.
                    console.warn("Skipping article without ID", article.title)
                }
            }
            setSummaries(results)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const approveSummary = async (s: Summary, article?: Article) => {
        if (!article?.id) return;
        try {
            const res = await fetch(`${API_URL}/admin/news-review/news/${article.id}/social`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ summary: s.summary }),
                credentials: "include"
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

    return (
        <main className="mx-auto max-w-4xl p-6">
            <header className="mb-6">
                <h1 className="text-3xl font-bold">Review & Approve Summaries</h1>
                <p className="text-sm text-muted-foreground">Generate tweet-length summaries and send approved ones to X.</p>
            </header>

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

                            {!s.approved && (
                                <div className="mt-3 flex gap-3 flex-wrap">
                                    <button
                                        onClick={() => approveSummary(s, articles[i])}
                                        className="rounded-md bg-zinc-900 px-3 py-1 text-sm text-white hover:bg-zinc-800 transition-colors"
                                    >
                                        Post to X
                                    </button>
                                    <button
                                        onClick={async () => {
                                            const article = articles[i];
                                            if (!article?.id) return;
                                            try {
                                                const res = await fetch(`${API_URL}/admin/news-review/news/${article.id}/publish`, {
                                                    method: 'PUT',
                                                    headers: { 'Content-Type': 'application/json' },
                                                    body: JSON.stringify({ is_published: true }),
                                                    credentials: 'include'
                                                });
                                                if (res.ok) {
                                                    setSummaries((prev) => prev.map((x) => (x.title === s.title ? { ...x, published: true } : x)));
                                                    alert('Published to Newsbite Platform!');
                                                } else {
                                                    alert('Failed to publish');
                                                }
                                            } catch (e) {
                                                console.error(e);
                                                alert('Error publishing news');
                                            }
                                        }}
                                        disabled={s.published}
                                        className={`rounded-md px-3 py-1 text-sm transition-colors ${s.published ? 'bg-green-100 text-green-700' : 'bg-blue-600 text-white hover:bg-blue-700'}`}
                                    >
                                        {s.published ? "Published" : "Publish to Newsbite"}
                                    </button>
                                    <button onClick={() => rejectSummary(s)} className="rounded-md border border-zinc-200 px-3 py-1 text-sm text-zinc-600 hover:bg-zinc-50">
                                        Reject
                                    </button>
                                </div>
                            )}
                        </article>
                    ))}
                </section>
            )}
        </main>
    )
}


