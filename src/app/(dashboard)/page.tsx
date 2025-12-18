import ArticleGrid from "./articles/_components/ArticleGrid";
import { HeroCarousel } from "./articles/_components/HeroCarousel";
import { Button } from "@/components/ui/button";
import { Article } from "@/types/article";
import Link from "next/link";
import { articlesService } from "@/services/articles.service";
import dynamic from "next/dynamic";

const ArticlesByCategory = dynamic(() => import("./articles/_components/ArticlesByCategory").then(mod => mod.ArticlesByCategory), {
    loading: () => <div className="h-96 w-full animate-pulse bg-muted/20 rounded-3xl" />,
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
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 bg-background text-foreground pb-20">
            {/* Hero Section - High Impact */}
            <section className="mb-20 pt-8">
                <HeroCarousel articles={featuredArticles} />
            </section>

            {/* Featured Stories Section */}
            <section className="mb-24">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div className="space-y-2">
                        <div className="flex items-center gap-2">
                            <div className="w-8 h-1 bg-accent rounded-full" />
                            <span className="text-xs font-black uppercase tracking-widest text-accent">Latest Updates</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tight">
                            Featured <span className="text-accent">Stories</span>
                        </h2>
                        <p className="text-muted-foreground font-medium max-w-xl">
                            Our team's pick of the most impactful and thought-provoking journalism from around the world.
                        </p>
                    </div>
                    <Button
                        variant="ghost"
                        className="group font-bold rounded-2xl px-6 py-6 hover:bg-muted text-foreground transition-all flex items-center gap-2 hover:gap-3"
                        asChild
                    >
                        <Link href="/articles">
                            Explore All News
                            <div className="p-1 rounded-full bg-accent text-accent-foreground group-hover:scale-110 transition-transform">
                                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.14645 3.14645C8.34171 2.95118 8.65829 2.95118 8.85355 3.14645L12.8536 7.14645C13.0488 7.34171 13.0488 7.65829 12.8536 7.85355L8.85355 11.8536C8.65829 12.0488 8.34171 12.0488 8.14645 11.8536C7.95118 11.6583 7.95118 11.3417 8.14645 11.1464L11.2929 8H2.5C2.22386 8 2 7.77614 2 7.5C2 7.22386 2.22386 7 2.5 7H11.2929L8.14645 3.85355C7.95118 3.65829 7.95118 3.34171 8.14645 3.14645Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path></svg>
                            </div>
                        </Link>
                    </Button>
                </div>

                {articles.length > 0 ? (
                    <div className="space-y-16">
                        <ArticleGrid articles={articles.slice(0, 3)} />
                        {articles.length > 3 && (
                            <div className="space-y-8">
                                <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent" />
                                <ArticleGrid articles={articles.slice(3, 9)} className="lg:grid-cols-3" />
                            </div>
                        )}
                    </div>
                ) : (
                    <div className="text-center py-24 bg-muted/30 rounded-3xl border-2 border-dashed border-border/50">
                        <p className="text-muted-foreground font-bold text-lg">No stories matching your feed yet.</p>
                        <p className="text-sm text-muted-foreground mt-2">Come back later for fresh updates.</p>
                    </div>
                )}
            </section>

            {/* Categorized Content */}
            {categories.length > 0 && (
                <div className="space-y-32">
                    {categories.map((category) => (
                        <div key={category} className="space-y-12">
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
        </main>
    );
}
