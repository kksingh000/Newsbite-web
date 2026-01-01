import ArticleGrid from "./articles/_components/ArticleGrid";
import { HeroMagazine } from "./articles/_components/HeroMagazine";
import { NewsShorts } from "./articles/_components/NewsShorts";
import { LayoutSection } from "@/components/LayoutSection";
import { Button } from "@/components/ui/button";
import { Article } from "@/types/article";
import Link from "next/link";
import { articlesService } from "@/services/articles.service";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";
import Image from "next/image";
import { getImageUrl } from "@/lib/image-utils";

const ArticlesByCategory = dynamic(() => import("./articles/_components/ArticlesByCategory").then(mod => mod.ArticlesByCategory), {
    loading: () => <div className="h-96 w-full animate-pulse bg-zinc-900/10 rounded-[3rem]" />,
    ssr: true
});

export default async function Home() {
    let articles: Article[] = [];
    let categories: string[] = [];
    let featuredArticles: Article[] = [];

    try {
        const data = await articlesService.getDashboardData();
        articles = data.articles;
        categories = data.categories as any;
        featuredArticles = data.featuredArticles;
    } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
    }

    return (
        <main className="relative min-h-screen bg-background pb-32 overflow-x-hidden">

            {/* Hero Magazine Block */}
            <LayoutSection className="pt-32 md:pt-40 pb-12">
                <HeroMagazine   articles={featuredArticles} />
            </LayoutSection>

            {/* News Shorts Strip */}
            <section className="bg-muted/30 dark:bg-zinc-950  py-10 border-y border-border/40 mb-20">
                <NewsShorts articles={articles} />
            </section>

            {/* Dispatch Stream: Featured Content */}
            <LayoutSection className="pt-0 pb-32">
                 
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-10 border-b border-border/40 pb-16">
                    <div className="space-y-6">
                        <div className="flex   items-center gap-4">
                            <div className="w-12   h-[2px] bg-accent" />
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-accent flex items-center gap-2">
                                Primary Intelligence
                            </span>
                        </div>
                        <h2 className="text-5xl md:text-8xl font-serif font-black tracking-tighter leading-none text-foreground">
                            Global <span className="text-zinc-400 italic">Narratives</span>
                        </h2>
                        <p className="text-muted-foreground font-medium max-w-2xl text-xl leading-relaxed">
                            Curated insights and verified dispatches from our global bureau.
                            Reporting on the most critical developments shaping the world today.
                        </p>
                    </div>

                    <Button
                        asChild
                        className="bg-zinc-950 text-white dark:bg-accent dark:text-white hover:bg-zinc-800 rounded-sm px-12 py-9 h-auto text-[11px] font-black uppercase tracking-[0.3em] shadow-2xl transition-all duration-500 group/btn border-none"
                    >
                        <Link href="/articles" className="flex items-center gap-4">
                            Editorial Archive
                            <ArrowRight className="group-hover/btn:translate-x-2 transition-transform duration-500" size={18} />
                        </Link>
                    </Button>
                </div>

                {articles.length > 0 ? (
                    <div className="space-y-32">
                        {/* Top Tier Hierarchy */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                            <div className="lg:col-span-8">
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="news-badge bg-accent">Lead Investigation</span>
                                    <div className="h-px flex-1 bg-border/40" />
                                </div>
                                <ArticleGrid articles={articles.slice(0, 1)} className="!grid-cols-1 !md:grid-cols-1 !lg:grid-cols-1" />
                            </div>
                            <div className="lg:col-span-4">
                                <div className="flex items-center gap-4 mb-8">
                                    <span className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground">Rapid Dispatch</span>
                                    <div className="h-px flex-1 bg-border/40" />
                                </div>
                                <div className="flex flex-col gap-10">
                                    {articles.slice(1, 4).map(article => (
                                        <Link key={article.id} href={`/articles/${article.id}`} className="group block">
                                            <div className="flex gap-4 items-start">
                                                {/* Optional: Small Thumbnail */}
                                                <div className="w-24 h-24 flex-shrink-0 bg-muted rounded-sm overflow-hidden relative border border-border/40">
                                                    {article.image_url ? (
                                                        <Image
                                                            src={getImageUrl(article.image_url)}
                                                            alt={article.title}
                                                            fill
                                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full bg-accent/5 flex items-center justify-center">
                                                            <span className="text-xl font-black text-accent/20 uppercase">{article.category?.[0]}</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-col gap-3 flex-1 min-w-0">
                                                    <div className="flex justify-between items-start">
                                                        <span className="text-[9px] font-black text-accent uppercase tracking-widest">{article.category}</span>
                                                        <span className="text-[9px] font-bold text-muted-foreground/40 whitespace-nowrap ml-2">{article.read_time}</span>
                                                    </div>
                                                    <h3 className="text-lg font-serif font-black leading-tight group-hover:text-accent transition-colors line-clamp-3">{article.title}</h3>
                                                </div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Secondary Dispatch Grid */}
                        <div className="pt-24 border-t border-border/40">
                            <div className="flex items-center justify-between mb-16">
                                <h3 className="text-[12px] font-black uppercase tracking-[0.5em] text-foreground">Standardized Reporting</h3>
                                <TrendingUp size={16} className="text-accent/30" />
                            </div>
                            <ArticleGrid articles={articles.slice(4, 10)} className="lg:grid-cols-3 gap-y-20" />
                        </div>
                    </div>
                ) : (
                    <div className="text-center py-40 bg-muted/10 rounded-sm border border-dashed border-border/40">
                        <div className="w-16 h-16 bg-muted/30 rounded-sm flex items-center justify-center mx-auto mb-8">
                            <Sparkles size={24} className="text-accent animate-pulse" />
                        </div>
                        <p className="text-muted-foreground font-black uppercase tracking-[0.3em] text-xs">Synchronizing Intelligence Stream...</p>
                    </div>
                )}
            </LayoutSection>

            {/* Sectional Archives */}
            {categories.length > 0 && (
                <LayoutSection className="pt-0 pb-20 space-y-48">
                    {categories.map((category) => (
                        <div key={category} className="group/cat relative pt-20 border-t border-border/40">
                            {/* Vertical Bureau Identifier */}
                            <div className="absolute -left-12 lg:-left-20 top-20 h-full hidden xl:flex flex-col items-center">
                                <div className="h-12 w-px bg-accent" />
                                <span className="[writing-mode:vertical-lr] rotate-180 py-8 text-[11px] font-black uppercase tracking-[0.6em] text-accent/40 group-hover/cat:text-accent transition-colors">
                                    {category}
                                </span>
                            </div>

                            <div className="mb-16">
                                <div className="flex items-center gap-4 mb-6">
                                    <span className="text-[10px] font-black text-accent uppercase tracking-[0.4em]">Sector Analysis</span>
                                    <div className="h-px w-20 bg-accent/20" />
                                </div>
                                <h2 className="text-4xl md:text-6xl font-serif font-black tracking-tighter uppercase">{category} Bureau</h2>
                            </div>

                            <ArticlesByCategory
                                category={category}
                                articles={articles.filter((article) => article.category === category)}
                                showViewAll={true}
                                gridColumns="3"
                            />
                        </div>
                    ))}
                </LayoutSection>
            )}
        </main>
    );
}
