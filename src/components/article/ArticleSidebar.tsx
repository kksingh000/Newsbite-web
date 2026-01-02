import React from "react";
import { ShareButtons } from "@/components/ShareButtons";

interface ArticleSidebarProps {
    title: string;
    shareUrl: string;
    isNews: boolean;
}

export function ArticleSidebar({ title, shareUrl, isNews }: ArticleSidebarProps) {
    return (
        <aside className="lg:w-1/4 order-2 lg:order-1 flex flex-col gap-12 animate-in fade-in slide-in-from-left-8 duration-1000 delay-500 fill-mode-both">
            <div className="space-y-8 sticky top-32">
                <div className="flex flex-col gap-6 px-4">
                    <p className="text-[9px] text-muted-foreground font-black uppercase tracking-widest">
                        Circulate {isNews ? "Dispatch" : "Report"}
                    </p>
                    <ShareButtons
                        title={title}
                        url={shareUrl}
                    />
                </div>
            </div>
        </aside>
    );
}
