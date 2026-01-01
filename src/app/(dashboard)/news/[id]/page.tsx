import { newsService } from "@/services/news.service";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Metadata } from "next";
import DOMPurify from "isomorphic-dompurify";
import { getImageUrl } from "@/lib/image-utils";
import Link from "next/link";

interface Props {
    params: Promise<{ id: string }>;
}

// Force dynamic rendering - don't try to pre-render at build time
export const dynamic = 'force-dynamic';
// Alternative: Use ISR with revalidation
// export const revalidate = 60; // Revalidate every 60 seconds

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { id } = await params;
    try {
        const article = await newsService.getNewsByIdAsArticle(id);
        if (!article) return { title: 'News Not Found' };

        return {
            title: article.title,
            description: article.subtitle || article.content.substring(0, 160),
            openGraph: {
                images: [getImageUrl(article.image_url)],
            },
        };
    } catch (e) {
        return { title: 'News Error' };
    }
}

import { ArticleDetailLayout } from "@/components/ArticleDetailLayout";

export default async function NewsDetailPage({ params }: Props) {
    const { id } = await params;
    let article;

    try {
        article = await newsService.getNewsByIdAsArticle(id);

        if (!article) {
            console.error(`News not found for ID: ${id}`);
            notFound();
        }
    } catch (e: any) {
        console.error('Failed to fetch news detail:', {
            id,
            error: e.message,
            stack: e.stack,
            response: e.response?.data
        });
        notFound();
    }

    // Map to normalized data shape
    const normalizedData = {
        id: article.id,
        title: article.title,
        subtitle: undefined, // Explicitly remove subtitle for News
        content: article.content,
        image_url: article.image_url,
        image_alt_text: article.id, // news might need better alt text field
        author_name: article.author_name || 'NewsBite Team',
        author_avatar: article.author_avatar,
        published_at: article.published_at || article.created_at,
        category: article.category || 'World Dispatch', // news field is 'category'
        updated_at: article.updated_at
    };


    return (
        <ArticleDetailLayout
            data={normalizedData}
            meta={{
                type: "news",
                breadcrumbRoot: { label: "News Bureau", href: "/news" },
                badgeLabel: "Breaking Update"
            }}
        />
    );
}
