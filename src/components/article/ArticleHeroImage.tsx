import React from "react";
import Image from "next/image";
import { getImageUrl } from "@/lib/image-utils";
import { LayoutSection } from "@/components/LayoutSection";

interface ArticleHeroImageProps {
    image_url: string;
    alt_text?: string;
    title: string;
    isNews: boolean;
}

export function ArticleHeroImage({ image_url, alt_text, title, isNews }: ArticleHeroImageProps) {
    return (
        <LayoutSection className="mt-4 mb-8 animate-in fade-in zoom-in-95 duration-1000 delay-300 fill-mode-both pt-0 pb-0">
            <div
                className={`relative rounded-sm overflow-hidden shadow-2xl border border-border/40 group ${isNews ? "aspect-[16/9]" : "aspect-[21/9]"}`}
            >
                <Image
                    src={getImageUrl(image_url)}
                    alt={alt_text || title}
                    fill
                    className="object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                    priority
                    sizes="(max-width: 768px) 100vw, 1400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-40"></div>
            </div>
        </LayoutSection>
    );
}
