import { LayoutSection } from "@/components/LayoutSection";
import { Download, FileImage } from "lucide-react";

export default function MediaKitPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-4xl mx-auto space-y-12">
                <div className="text-center space-y-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-black">Media Resources</h1>
                    <p className="text-muted-foreground text-lg">Official brand assets, logos, and guidelines for NewsBite.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="p-8 border border-border/50 rounded-xl bg-card space-y-6">
                        <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center shadow-lg shadow-accent/20">
                            <span className="text-white font-serif font-black text-2xl">NB</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Brand Mark</h3>
                            <p className="text-muted-foreground text-sm mb-4">The official NewsBite monogram functionality.</p>
                            <button className="flex items-center gap-2 text-sm font-bold text-accent hover:underline">
                                <Download className="w-4 h-4" /> Download SVG
                            </button>
                        </div>
                    </div>

                    <div className="p-8 border border-border/50 rounded-xl bg-card space-y-6">
                        <div className="flex flex-col">
                            <span className="text-3xl font-serif font-black tracking-tighter uppercase leading-none">NewsBite</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-2">Wordmark</h3>
                            <p className="text-muted-foreground text-sm mb-4">The primary logo type for official communications.</p>
                            <button className="flex items-center gap-2 text-sm font-bold text-accent hover:underline">
                                <Download className="w-4 h-4" /> Download SVG
                            </button>
                        </div>
                    </div>
                </div>

                <div className="mt-12 p-6 bg-muted/20 rounded-lg text-sm text-muted-foreground">
                    <p><strong>Usage Guidelines:</strong> Please do not alter the colors or proportions of the logo. Always maintain clear space around the brand mark.</p>
                </div>

            </div>
        </LayoutSection>
    );
}
