import { LayoutSection } from "@/components/LayoutSection";

export default function OurStoryPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-3xl mx-auto space-y-8">
                <h1 className="text-4xl md:text-6xl font-serif font-black tracking-tight mb-8">Forging the Future of Journalism.</h1>

                <div className="prose dark:prose-invert prose-lg">
                    <p className="lead text-xl md:text-2xl font-serif italic text-muted-foreground mb-8">
                        NewsBite was born from a simple yet powerful idea: that in an age of noise, the world needs clarity, verified intelligence, and cinematic storytelling.
                    </p>

                    <p>
                        We are a global bureau service dedicated to precision reporting. We don't just aggregate news; we verify, analyze, and present it with a commitment to truth and aesthetic excellence.
                    </p>

                    <p>
                        Our mission is to empower our readers with the information they need to navigate a complex world. Whether it's breaking political shifts, technological breakthroughs, or cultural movements, NewsBite is there to capture the pulse of the moment.
                    </p>

                    <h3>Our Core Values</h3>
                    <ul>
                        <li><strong>Accuracy First:</strong> Uncompromising dedication to facts.</li>
                        <li><strong>Cinematic Editorial:</strong> News shouldn't just be read; it should be experienced.</li>
                        <li><strong>Global Perspective:</strong> Stories that matter, from every corner of the globe.</li>
                    </ul>
                </div>
            </div>
        </LayoutSection>
    );
}
