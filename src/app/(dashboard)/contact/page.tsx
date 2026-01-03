import { LayoutSection } from "@/components/LayoutSection";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Link from "next/link";

export default function ContactPage() {
    return (
        <LayoutSection className="py-24">
            <div className="max-w-3xl mx-auto space-y-12">
                <div className="space-y-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-serif font-black tracking-tight">Get in Touch</h1>
                    <p className="text-muted-foreground text-lg">
                        We'd love to hear from you. Here's how you can reach us.
                    </p>
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                    {/* Email */}
                    <div className="p-6 rounded-lg border border-border/50 bg-card hover:border-accent/50 transition-colors group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                                <Mail className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="font-bold text-lg">Email</h3>
                        </div>
                        <Link
                            href="mailto:newsbiteteam@gmail.com"
                            className="text-muted-foreground hover:text-accent transition-colors block break-all"
                        >
                            newsbiteteam@gmail.com
                        </Link>
                        <p className="text-xs text-muted-foreground/60 mt-2">
                            For general inquiries and support.
                        </p>
                    </div>

                    {/* Phone */}
                    <div className="p-6 rounded-lg border border-border/50 bg-card hover:border-accent/50 transition-colors group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                                <Phone className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="font-bold text-lg">Phone</h3>
                        </div>
                        <Link
                            href="tel:+919837262798"
                            className="text-muted-foreground hover:text-accent transition-colors"
                        >
                            +91 9837-262-798
                        </Link>
                        <p className="text-xs text-muted-foreground/60 mt-2">
                            Mon-Fri, 9am - 6pm IST
                        </p>
                    </div>

                    {/* Address */}
                    <div className="p-6 rounded-lg border border-border/50 bg-card hover:border-accent/50 transition-colors group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                                <MapPin className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="font-bold text-lg">Headquarters</h3>
                        </div>
                        <address className="not-italic text-muted-foreground">
                            New Delhi, India
                        </address>
                    </div>

                    {/* Hours */}
                    <div className="p-6 rounded-lg border border-border/50 bg-card hover:border-accent/50 transition-colors group">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-full bg-accent/10 group-hover:bg-accent/20 transition-colors">
                                <Clock className="w-6 h-6 text-accent" />
                            </div>
                            <h3 className="font-bold text-lg">Office Hours</h3>
                        </div>
                        <p className="text-muted-foreground">
                            Monday - Friday<br />
                            9:00 AM - 6:00 PM IST
                        </p>
                    </div>
                </div>

                <div className="p-8 rounded-lg bg-muted/20 border border-border/50 text-center space-y-4">
                    <h3 className="font-bold text-xl font-serif">Partnerships & Advertising</h3>
                    <p className="text-muted-foreground">
                        Interested in advertising with NewsBite? Please contact our sales team.
                    </p>
                    <Link href="/advertise" className="inline-block px-6 py-2 bg-accent text-white rounded-full font-medium hover:bg-accent/90 transition-colors">
                        Advertising Solutions
                    </Link>
                </div>

            </div>
        </LayoutSection>
    );
}
