import { LayoutSection } from "@/components/LayoutSection";
import { MoveRight, TrendingUp, Users, Target } from "lucide-react";
import Link from "next/link";

export default function AdvertisePage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-4xl mx-auto space-y-16">

                {/* Header */}
                <div className="text-center space-y-6">
                    <span className="text-accent font-bold tracking-widest uppercase text-sm">Grow with us</span>
                    <h1 className="text-5xl md:text-7xl font-serif font-black tracking-tight leading-none">
                        Advertise on <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-red-600">NewsBite</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        Connect with an influential global audience. We offer premium advertising solutions tailored to your brand's unique needs.
                    </p>
                </div>

                {/* Stats / Benefits */}
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="p-6 bg-card border border-border/50 rounded-xl space-y-4">
                        <Users className="w-10 h-10 text-accent mb-2" />
                        <h3 className="text-2xl font-bold font-serif">Global Reach</h3>
                        <p className="text-muted-foreground">Engage with millions of readers across technology, business, and culture verticles.</p>
                    </div>
                    <div className="p-6 bg-card border border-border/50 rounded-xl space-y-4">
                        <Target className="w-10 h-10 text-accent mb-2" />
                        <h3 className="text-2xl font-bold font-serif">Precise Targeting</h3>
                        <p className="text-muted-foreground">Reach exactly who you want with our advanced segmentation and context-aware ad placements.</p>
                    </div>
                    <div className="p-6 bg-card border border-border/50 rounded-xl space-y-4">
                        <TrendingUp className="w-10 h-10 text-accent mb-2" />
                        <h3 className="text-2xl font-bold font-serif">High Impact</h3>
                        <p className="text-muted-foreground">Leverage cinematic formats and premium positions that drive real engagement and ROI.</p>
                    </div>
                </div>

                {/* CTA */}
                <div className="bg-zinc-950 text-white rounded-2xl p-10 md:p-16 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-accent/20 blur-[100px] opacity-20 group-hover:opacity-40 transition-opacity" />

                    <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="space-y-4 text-center md:text-left">
                            <h2 className="text-3xl font-black font-serif">Ready to start your campaign?</h2>
                            <p className="text-zinc-400 max-w-md">
                                Get in touch with our sales team to request a media kit and discuss custom packages.
                            </p>
                        </div>
                        <Link
                            href="mailto:newsbiteteam@gmail.com?subject=Advertising Inquiry"
                            className="bg-white text-black px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-zinc-200 transition-colors"
                        >
                            Contact Sales
                            <MoveRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>

            </div>
        </LayoutSection>
    );
}
