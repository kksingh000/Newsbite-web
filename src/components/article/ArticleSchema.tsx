import { getImageUrl } from "@/lib/image-utils";

interface ArticleSchemaProps {
    data: {
        title: string;
        subtitle?: string;
        content: string;
        image_url: string;
        published_at: string | Date;
        updated_at?: string | Date;
        author_name: string;
        author_avatar?: string;
    };
}

export function ArticleSchema({ data }: ArticleSchemaProps) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: data.title,
        description: data.subtitle || data.content.substring(0, 160),
        image: [getImageUrl(data.image_url)],
        datePublished: data.published_at,
        dateModified: data.updated_at || data.published_at,
        author: {
            "@type": "Person",
            name: data.author_name,
            image: getImageUrl(data.author_avatar),
        },
        publisher: {
            "@type": "Organization",
            name: "NewsBite",
            logo: {
                "@type": "ImageObject",
                url: "https://www.newsbite.in/og-default.jpg",
            },
        },
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
    );
}
