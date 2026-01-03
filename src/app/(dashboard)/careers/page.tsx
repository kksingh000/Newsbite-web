import { LayoutSection } from "@/components/LayoutSection";
import { Briefcase } from "lucide-react";
import Link from 'next/link';

export default function CareersPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-3xl mx-auto space-y-12 text-center">
                <div className="space-y-6">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Briefcase className="w-8 h-8 text-accent" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-serif font-black">Join Our Newsroom</h1>
                    <p className="text-xl text-muted-foreground">
                        We are looking for passionate storytellers, developers, and visionaries.
                    </p>
                </div>

                <div className="p-12 border border-dashed border-border rounded-xl bg-muted/10">
                    <h3 className="text-2xl font-bold mb-2">No Open Positions</h3>
                    <p className="text-muted-foreground mb-6">
                        We are currently fully staffed, but we are always on the lookout for exceptional talent.
                    </p>
                    <Link
                        href="mailto:newsbiteteam@gmail.com?subject=Career Inquiry"
                        className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90"
                    >
                        Send Unsolicited Application
                    </Link>
                </div>
            </div>
        </LayoutSection>
    );
}
