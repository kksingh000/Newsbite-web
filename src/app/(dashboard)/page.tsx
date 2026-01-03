import { articlesService } from "@/services/articles.service";
import { groupArticlesByCategory } from "@/lib/article-utils";
import { HeroMagazine } from "./articles/_components/HeroMagazine";
import { NewsShorts } from "./articles/_components/NewsShorts";
import { LayoutSection } from "@/components/LayoutSection";
import { DispatchStream } from "@/components/dashboard/DispatchStream";
import { SectorAnalysis } from "@/components/dashboard/SectorAnalysis";
import { GlobalSearchBar } from "@/components/dashboard/GlobalSearchBar";
import { Article } from "@/types/article";

export const dynamic = 'force-dynamic'; // Ensure fresh data on each request

export default async function Home() {
    let articles: Article[] = [];
    let news: Article[] = [];
    let categories: string[] = [];
    let featuredArticles: Article[] = [];

    try {
        const data = await articlesService.getDashboardData();
        articles = data.articles;
        news = data.news;
        categories = data.categories as string[];
        featuredArticles = data.featuredArticles;
    } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
    }

    // Optimize: Pre-group articles O(N) instead of O(N*M) in render
    const groupedArticles = groupArticlesByCategory(articles);

    return (
        <main className="relative min-h-screen bg-background pb-32 overflow-x-hidden">

            {/* Hero Magazine Block */}
            <LayoutSection className="pt-32 md:pt-40 pb-12">
                {/* Global Search Injection */}
                <div className="mb-12">
                    <GlobalSearchBar
                        className="max-w-xl mx-auto"
                        placeholder="Search Intelligence Database..."
                    />
                </div>
                <HeroMagazine articles={featuredArticles} />
            </LayoutSection>

            {/* News Shorts Strip */}
            <section className="bg-muted/30 dark:bg-zinc-950 py-10 border-y border-border/40 mb-20">
                <NewsShorts articles={news} />
            </section>

            {/* Dispatch Stream: Featured Content */}
            <LayoutSection className="pt-0 pb-32">
                <DispatchStream articles={articles} />
            </LayoutSection>

            {/* Sectional Archives */}
            <SectorAnalysis

                categories={categories}
                groupedArticles={groupedArticles}
            />
        </main>
    );
}
