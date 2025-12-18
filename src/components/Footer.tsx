import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { MessageCircle, Twitter, Instagram, Youtube, RedoDot as Reddit, Hexagon } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const socialLinks = [
    {
      icon: MessageCircle,
      href: "https://whatsapp.com/channel/0029VbAFleF84OmGwXijc91T",
      label: "WhatsApp",
      style: "hover:bg-[#25D366] hover:text-white",
    },
    { icon: Twitter, href: "https://x.com/newsbite_in", label: "X", style: "hover:bg-black hover:text-white" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/newsbite_in",
      label: "Instagram",
      style: "hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white",
    },
    { icon: Youtube, href: "https://www.youtube.com/@newsbite_in", label: "YouTube", style: "hover:bg-[#FF0000] hover:text-white" },
    { icon: Reddit, href: "https://www.reddit.com/user/newsbite_in/", label: "Reddit", style: "hover:bg-[#FF4500] hover:text-white" },
  ]

  const navGroups = [
    {
      title: "Newsroom",
      links: [
        { label: "Entertainment", href: "/news?category=entertainment" },
        { label: "Technology", href: "/news?category=technology" },
        { label: "Business", href: "/news?category=business" },
        { label: "Culture", href: "/news?category=culture" }
      ]
    },
    {
      title: "Ecosystem",
      links: [
        { label: "Our Story", href: "/our-story" },
        { label: "The Team", href: "/team" },
        { label: "Careers", href: "/careers" },
        { label: "Media Kit", href: "/media" }
      ]
    },
    {
      title: "Security",
      links: [
        { label: "Privacy Core", href: "/privacy-policy" },
        { label: "Terms of Use", href: "/terms-of-service" },
        { label: "Digital Safety", href: "/cookie-policy" },
        { label: "Sitemap", href: "/sitemap" }
      ]
    }
  ];

  return (
    <footer className="bg-background text-foreground border-t border-border/50 pt-24 pb-12 selection:bg-accent selection:text-accent-foreground">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Top Section: Newsletter */}
        <NewsletterForm />

        {/* Global Structural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-16 mb-24">

          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground group-hover:rotate-12 transition-transform duration-500 shadow-lg shadow-accent/20">
                <Hexagon size={24} fill="currentColor" opacity={0.2} />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tighter uppercase tracking-[0.1em]">NewsBite</span>
                <span className="block text-[8px] font-black uppercase tracking-[0.4em] text-accent mt-[-4px]">Intelligence Engine</span>
              </div>
            </Link>

            <p className="text-muted-foreground text-sm font-medium leading-relaxed max-w-xs">
              Revolutionizing news consumption with verified updates, interactive sentiment analysis, and premium editorial deep-dives.
            </p>

            <div className="flex flex-wrap gap-3">
              {socialLinks.map(({ icon: Icon, href, label, style }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 rounded-2xl bg-muted/40 border border-border/50 flex items-center justify-center text-muted-foreground transition-all duration-500 ${style} hover:shadow-xl hover:-translate-y-1`}
                  title={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-4 grid grid-cols-2 md:grid-cols-3 gap-12">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-foreground border-l-2 border-accent pl-4">{group.title}</h4>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-bold text-muted-foreground hover:text-accent transition-colors flex items-center gap-2 group"
                      >
                        <div className="w-1.5 h-1.5 rounded-full bg-accent/20 group-hover:bg-accent transition-colors" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Final Lineage */}
        <div className="pt-12 border-t border-border/10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap justify-center md:justify-start gap-8 order-2 md:order-1">
            {["Advertise", "Contact Support", "RSS Flux", "Status"].map((link) => (
              <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors">{link}</a>
            ))}
          </div>

          <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 order-1 md:order-2 flex items-center gap-4">
            <span>© {new Date().getFullYear()} NewsBite Digital</span>
            <div className="w-1 h-1 rounded-full bg-border" />
            <span className="text-accent underline decoration-accent/20">Version 2.0.4-PRO</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
