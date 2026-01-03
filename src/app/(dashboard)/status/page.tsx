import { LayoutSection } from "@/components/LayoutSection";
import { CheckCircle2, AlertCircle } from "lucide-react";

export default function StatusPage() {
    const systems = [
        { name: "Website (www.newsbite.in)", status: "operational" },
        { name: "Mobile Application (iOS & Android)", status: "operational" },
        { name: "Content Delivery Network (CDN)", status: "operational" },
        { name: "Search & Indexing", status: "operational" },
        { name: "User Authentication", status: "operational" },
        { name: "Newsletter Services", status: "operational" },
    ];

    return (
        <LayoutSection className="py-24">
            <div className="max-w-2xl mx-auto space-y-12">
                <div className="space-y-4">
                    <h1 className="text-4xl font-serif font-black">System Status</h1>
                    <div className="bg-green-500/10 border border-green-500/20 p-4 rounded-lg flex items-center gap-4 text-green-600 dark:text-green-400">
                        <CheckCircle2 className="w-6 h-6" />
                        <span className="font-bold text-lg">All Systems Operational</span>
                    </div>
                </div>

                <div className="space-y-4">
                    {systems.map((sys) => (
                        <div key={sys.name} className="flex items-center justify-between p-4 bg-muted/20 rounded-lg border border-border/40">
                            <span className="font-medium">{sys.name}</span>
                            <div className="flex items-center gap-2">
                                <span className="capitalize text-sm font-bold text-green-600 dark:text-green-400">{sys.status}</span>
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            </div>
                        </div>
                    ))}
                </div>

                <p className="text-xs text-muted-foreground text-center">
                    Last updated: {new Date().toLocaleString()}
                </p>
            </div>
        </LayoutSection>
    );
}
