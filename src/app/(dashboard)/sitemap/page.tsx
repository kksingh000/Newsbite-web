import { LayoutSection } from "@/components/LayoutSection";
import Link from "next/link";

export default function SitemapPage() {
    const links = [
        {
            section: "Newsroom", items: [
                { label: "Entertainment", href: "/news?category=entertainment" },
                { label: "Technology", href: "/news?category=technology" },
                { label: "Business", href: "/news?category=business" },
                { label: "Culture", href: "/news?category=culture" }
            ]
        },
        {
            section: "Company", items: [
                { label: "Our Story", href: "/our-story" },
                { label: "The Team", href: "/team" },
                { label: "Careers", href: "/careers" },
                { label: "Media Kit", href: "/media" }
            ]
        },
        {
            section: "Legal", items: [
                { label: "Privacy Policy", href: "/privacy-policy" },
                { label: "Terms of Use", href: "/terms-of-service" },
                { label: "Cookie Policy", href: "/cookie-policy" },
            ]
        },
        {
            section: "Connect", items: [
                { label: "Advertise", href: "/advertise" },
                { label: "Contact Us", href: "/contact" },
                { label: "Status", href: "/status" },
            ]
        }
    ];

    return (
        <LayoutSection className="py-24">
            <div className="max-w-4xl mx-auto space-y-12">
                <h1 className="text-4xl font-serif font-black">Sitemap</h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {links.map((group) => (
                        <div key={group.section} className="space-y-6">
                            <h2 className="text-xl font-bold uppercase tracking-widest text-accent border-b border-accent/20 pb-2">{group.section}</h2>
                            <ul className="space-y-3">
                                {group.items.map((item) => (
                                    <li key={item.label}>
                                        <Link href={item.href} className="text-muted-foreground hover:text-foreground transition-colors hover:underline">
                                            {item.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </LayoutSection>
    );
}
