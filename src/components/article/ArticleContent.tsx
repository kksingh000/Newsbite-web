import React from "react";

interface ArticleContentProps {
    content: string;
    isNews: boolean;
}

export function ArticleContent({ content, isNews }: ArticleContentProps) {
    return (
        <div className="lg:w-3/4 order-1 lg:order-2 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400 fill-mode-both">
            <div
                className="prose prose-zinc dark:prose-invert prose-lg max-w-none 
                prose-headings:font-serif prose-headings:font-black prose-headings:tracking-tight 
                prose-h2:text-3xl prose-h2:mt-16 prose-h2:mb-8 prose-h2:text-foreground
                prose-p:leading-[1.9] prose-p:text-foreground/90 prose-p:mb-8 font-inter
                prose-blockquote:border-l-accent prose-blockquote:bg-accent/5 prose-blockquote:py-6 prose-blockquote:px-10 prose-blockquote:rounded-r-sm prose-blockquote:font-serif prose-blockquote:italic
                prose-img:rounded-sm prose-img:shadow-2xl prose-img:border prose-img:border-border/40
                selection:bg-accent/20 selection:text-accent"
                dangerouslySetInnerHTML={{
                    __html: content,
                }}
            />

            {/* Article Footer */}
            <div className="mt-20 pt-12 border-t border-border/40 flex flex-col md:flex-row md:items-center justify-between gap-10">
                <div className="text-[10px] text-muted-foreground font-black uppercase tracking-[0.2em] leading-relaxed">
                    Original reporting from{" "}
                    <span className="text-foreground">
                        NewsBite {isNews ? "International" : "Editorial Staff"}
                    </span>
                </div>
                <div className="flex items-center gap-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-accent">
                        End of {isNews ? "Broadcast" : "Dispatch"}
                    </span>
                    <div className="h-[1px] w-24 bg-accent/30"></div>
                </div>
            </div>
        </div>
    );
}
