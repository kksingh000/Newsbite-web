import { LayoutSection } from "@/components/LayoutSection";
import { User2 } from "lucide-react";

export default function TeamPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-5xl mx-auto space-y-12">
                <div className="text-center max-w-2xl mx-auto space-y-4">
                    <h1 className="text-4xl md:text-5xl font-serif font-black">The NewsBite Team</h1>
                    <p className="text-muted-foreground text-lg">
                        A diverse group of journalists, engineers, and creatives working together to redefine global news.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Placeholder Team Members */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="group relative overflow-hidden bg-muted/20 rounded-xl border border-border/50">
                            <div className="aspect-[4/5] bg-muted flex items-center justify-center">
                                <User2 className="w-20 h-20 text-muted-foreground/30" />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold font-serif">Team Member {i}</h3>
                                <p className="text-accent text-sm font-bold uppercase tracking-wider mb-2">Editor in Chief</p>
                                <p className="text-muted-foreground text-sm">Dedicated to bringing uncoverd stories to light.</p>
                            </div>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-12">
                    <p className="text-muted-foreground">And many more contributors worldwide.</p>
                </div>
            </div>
        </LayoutSection>
    );
}
