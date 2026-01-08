import React from "react";
import Link from "next/link";
import { LayoutSection } from "@/components/LayoutSection";
import { ArticleSchema } from "@/components/article/ArticleSchema";
import { ArticleHeader } from "@/components/article/ArticleHeader";
import { ArticleHeroImage } from "@/components/article/ArticleHeroImage";
import { ArticleSidebar } from "@/components/article/ArticleSidebar";
import { ArticleContent } from "@/components/article/ArticleContent";
import PollWidget from "@/components/PollWidget";

interface ArticleDetailLayoutProps {
    data: {
        id: string;
        title: string;
        subtitle?: string;
        content: string;
        image_url: string;
        image_alt_text?: string;
        author_name: string;
        author_avatar?: string;
        published_at: string | Date;
        category: string;
        updated_at?: string | Date;
    };
    meta: {
        type: "article" | "news"; // 'article' = Professional Editorial, 'news' = Breaking Update
        breadcrumbRoot: { label: string; href: string };
        badgeLabel: string;
    };
}

export function ArticleDetailLayout({ data, meta }: ArticleDetailLayoutProps) {
    const isNews = meta.type === "news";
    const shareUrl = `${process.env.NEXT_PUBLIC_APP_URL || 'https://www.newsbite.in'}/${isNews ? 'news' : 'articles'}/${data.id}`;

    const pollProps = isNews
        ? { newsId: data.id, category: data.category }
        : { articleId: data.id, category: data.category }; // Map to data.category which seems to be category name

    return (
        <article className="min-h-screen bg-background pb-24 overflow-x-hidden">
            <ArticleSchema data={data} />

            {/* Breadcrumb Navigation - Adjusted pt to clear fixed header stack (Ticker + Nav + SubBar) */}
            <LayoutSection className="pt-20 md:pt-32 lg:pt-36 pb-4">
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 overflow-x-auto whitespace-nowrap scrollbar-hide">
                    <Link href="/" className="hover:text-accent transition-colors">
                        Home
                    </Link>
                    <span className="opacity-40">/</span>
                    <Link
                        href={meta.breadcrumbRoot.href}
                        className="hover:text-accent transition-colors"
                    >
                        {meta.breadcrumbRoot.label}
                    </Link>
                    <span className="opacity-40">/</span>
                    <span className="text-zinc-400">
                        {data.category || (isNews ? "World Dispatch" : "In-Depth Feature")}
                    </span>
                </div>
            </LayoutSection>

            <ArticleHeader data={data} meta={meta} />

            <ArticleHeroImage
                image_url={data.image_url}
                alt_text={data.image_alt_text}
                title={data.title}
                isNews={isNews}
            />

            {/* Main Content Layout */}
            <LayoutSection className="pt-0">
                <div className="flex flex-col lg:flex-row gap-16 lg:gap-20">
                    <ArticleSidebar
                        title={data.title}
                        shareUrl={shareUrl}
                        isNews={isNews}
                    />
                    <div className="flex-1 min-w-0">
                        <ArticleContent
                            content={data.content}
                            isNews={isNews}
                        />
                        <div className="mt-8">
                            <PollWidget {...pollProps} />
                        </div>
                    </div>
                </div>
            </LayoutSection>
        </article>
    );
}
