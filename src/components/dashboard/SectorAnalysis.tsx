import React from "react";
import { Article } from "@/types/article";
import { LayoutSection } from "@/components/LayoutSection";
import { ArticlesByCategory } from "@/app/(dashboard)/articles/_components/ArticlesByCategory";

interface SectorAnalysisProps {
    categories: string[];
    groupedArticles: Record<string, Article[]>;
}

export function SectorAnalysis({ categories, groupedArticles }: SectorAnalysisProps) {
    if (!categories || categories.length === 0) return null;

    return (
        <LayoutSection className="pt-0 pb-20 space-y-48">
            {categories.map((category) => {
                const categoryArticles = groupedArticles[category] || [];
                if (categoryArticles.length === 0) return null;

                return (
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
                            articles={categoryArticles}
                            showViewAll={true}
                            gridColumns="3"
                        />
                    </div>
                );
            })}
        </LayoutSection>
    );
}
