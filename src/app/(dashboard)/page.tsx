import ArticleGrid from "./articles/_components/ArticleGrid";
import { HeroCarousel } from "./articles/_components/HeroCarousel";
import { Button } from "@/components/ui/button";
import { Article } from "@/types/article";
import Link from "next/link";
import { articlesService } from "@/services/articles.service";
import dynamic from "next/dynamic";
import { ArrowRight, Sparkles, TrendingUp } from "lucide-react";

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
        <main className="relative min-h-screen bg-background">
            {/* Architectural Background Elements */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden h-full z-0">
                <div className="absolute top-0 left-1/4 w-px h-full bg-border/40" />
                <div className="absolute top-0 right-1/4 w-px h-full bg-border/40" />
                <div className="absolute top-[800px] left-0 w-full h-px bg-border/40" />
            </div>

            <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 relative z-10">
                {/* Hero Section: The Cinematic Entry */}
                <section className="pt-28 md:pt-32 pb-24">
                    <HeroCarousel articles={featuredArticles} />
                </section>

                {/* Intelligence Stream: Featured Content */}
                <section className="pb-32">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="flex -space-x-2">
                                   {[1, 2, 3].map(i => (
                                     <div key={i} className="w-6 h-6 rounded-full border-2 border-background bg-accent/20 flex items-center justify-center overflow-hidden">
                                        <div className="w-full h-full bg-accent opacity-40 animate-pulse" />
                                     </div>
                                   ))}
                                </div>
                                <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent flex items-center gap-2">
                                   <Sparkles size={12} fill="currentColor" />
                                   Top Selects
                                </span>
                            </div>
                            <h2 className="text-5xl md:text-7xl font-serif font-black tracking-tight leading-[0.95]">
                                Global <span className="text-accent underline decoration-accent/20 decoration-8 underline-offset-[12px]">Intelligence</span>
                            </h2>
                            <p className="text-muted-foreground font-medium max-w-2xl text-lg leading-relaxed">
                                Deciphering the world's most critical narratives. High-fidelity journalism for those who demand precision.
                            </p>
                        </div>
                        
                        <Button
                            asChild
                            className="bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 hover:bg-accent hover:text-white rounded-2xl px-10 py-8 text-[11px] font-black uppercase tracking-[0.2em] shadow-2xl transition-all duration-500 group/btn"
                        >
                            <Link href="/articles" className="flex items-center gap-3">
                                View Full Archive
                                <ArrowRight className="group-hover/btn:translate-x-2 transition-transform duration-500" size={16} />
                            </Link>
                        </Button>
                    </div>

                    {articles.length > 0 ? (
                        <div className="space-y-24">
                            <ArticleGrid articles={articles.slice(0, 3)} />
                            
                            {/* Mid-Page Interstitial Divider */}
                            <div className="relative py-12">
                                <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                                <div className="relative flex justify-center">
                                    <div className="px-6 py-2 rounded-full bg-background border border-border/60 flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.4em] text-muted-foreground">
                                       <TrendingUp size={14} className="text-accent" />
                                       Market Momentum
                                    </div>
                                </div>
                            </div>
                            
                            {articles.length > 3 && (
                                <ArticleGrid articles={articles.slice(3, 9)} className="lg:grid-cols-3" />
                            )}
                        </div>
                    ) : (
                        <div className="text-center py-32 bg-zinc-900/5 rounded-[3rem] border border-dashed border-border/50">
                            <div className="w-20 h-20 bg-accent/10 rounded-3xl flex items-center justify-center mx-auto mb-6">
                               <TrendingUp size={32} className="text-accent opacity-50" />
                            </div>
                            <p className="text-zinc-500 font-black uppercase tracking-[0.2em] text-sm">Synchronizing Intelligence Streams</p>
                        </div>
                    )}
                </section>

                {/* Categorized Nexus Dispatch */}
                {categories.length > 0 && (
                    <div className="space-y-40 pb-40">
                        {categories.map((category) => (
                            <div key={category} className="group/cat relative">
                                {/* Side Tag */}
                                <div className="absolute -left-12 lg:-left-20 top-0 h-full hidden xl:flex flex-col items-center">
                                   <div className="h-20 w-px bg-accent/40" />
                                   <span className="[writing-mode:vertical-lr] rotate-180 py-6 text-[10px] font-black uppercase tracking-[0.5em] text-accent/50 group-hover/cat:text-accent transition-colors">
                                      {category}
                                   </span>
                                   <div className="flex-grow w-px bg-border/40" />
                                </div>

                                <ArticlesByCategory
                                    category={category}
                                    articles={articles.filter((article) => article.category === category)}
                                    showViewAll={true}
                                    gridColumns="3"
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
}
