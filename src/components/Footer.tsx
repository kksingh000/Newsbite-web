import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { MessageCircle, Twitter, Instagram, Youtube, RedoDot as Reddit, Hexagon, Globe, ShieldCheck } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const socialLinks = [
    {
      icon: MessageCircle,
      href: "https://whatsapp.com/channel/0029VbAFleF84OmGwXijc91T",
      label: "WhatsApp",
      style: "hover:bg-accent hover:text-white",
    },
    { icon: Twitter, href: "https://x.com/newsbite_in", label: "X", style: "hover:bg-accent hover:text-white" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/newsbite_in",
      label: "Instagram",
      style: "hover:bg-accent hover:text-white",
    },
    { icon: Youtube, href: "https://www.youtube.com/@newsbite_in", label: "YouTube", style: "hover:bg-accent hover:text-white" },
    { icon: Reddit, href: "https://www.reddit.com/user/newsbite_in/", label: "Reddit", style: "hover:bg-accent hover:text-white" },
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
    <footer className="bg-background text-foreground border-t border-border/40 pt-32 pb-16 selection:bg-accent selection:text-white overflow-hidden relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2" />

      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16 relative z-10">

        {/* Intelligence Dispatch: Newsletter */}
        <section className="mb-32">
          <NewsletterForm />
        </section>

        {/* Global Structural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">

          {/* BRAND AUTHORITY BLOCK */}
          <div className="lg:col-span-4 space-y-10">
            <Link href="/" className="flex flex-col items-start gap-4 group">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent rounded-2xl flex items-center justify-center shadow-[0_15px_40px_rgba(var(--accent),0.3)] group-hover:rotate-[15deg] transition-all duration-700">
                  <span className="text-white font-heading font-black text-2xl">N</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-heading font-black tracking-tighter uppercase tracking-[0.05em] leading-none">NewsBite</span>
                  <span className="text-[9px] font-black uppercase tracking-[0.5em] text-accent mt-1">Intelligence Stream</span>
                </div>
              </div>
            </Link>

            <p className="text-muted-foreground/80 text-lg font-medium leading-relaxed max-w-sm font-sans">
              Forging the future of global journalism. Verified intelligence, cinematic editorial, and precision analytics for the world's most informed audience.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              {socialLinks.map(({ icon: Icon, href, label, style }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-12 h-12 rounded-2xl bg-muted/40 border border-border/50 flex items-center justify-center text-muted-foreground transition-all duration-500 luxury-shadow ${style} hover:scale-110 active:scale-95`}
                  title={label}
                >
                  <Icon className="w-5 h-5" strokeWidth={2.5} />
                </a>
              ))}
            </div>
          </div>

          {/* NAVIGATION ARCHITECTURE */}
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-16">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-8">
                <h4 className="text-[11px] font-black uppercase tracking-[0.4em] text-foreground border-l-4 border-accent pl-6 leading-none">
                  {group.title}
                </h4>
                <ul className="space-y-5">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm font-bold text-muted-foreground/60 hover:text-accent transition-all flex items-center gap-3 group/link"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-border group-hover/link:bg-accent group-hover/link:scale-125 transition-all" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* INTEL SIGNATURE & LEGAL */}
        <div className="pt-16 border-t border-border/40 flex flex-col xl:flex-row items-center justify-between gap-12">
          <div className="flex flex-wrap justify-center xl:justify-start gap-10">
            {["Advertise", "Contact Command", "Live Flux", "System Status"].map((link) => (
              <a
                key={link}
                href="#"
                className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground underline decoration-border/60 underline-offset-8 hover:text-foreground hover:decoration-accent transition-all duration-500"
              >
                {link}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-6 p-4 bg-muted/30 rounded-2xl backdrop-blur-3xl border border-white/5">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
              <ShieldCheck size={16} className="text-accent" />
              <span>© {new Date().getFullYear()} NewsBite Global Intelligence</span>
            </div>
            <div className="w-px h-6 bg-border/40 hidden md:block" />
            <div className="flex items-center gap-3">
              <span className="text-[9px] font-black uppercase tracking-widest text-accent bg-accent/5 px-3 py-1 rounded-full border border-accent/20">Nexus Core 2.5.0-V</span>
              <Globe size={14} className="text-muted-foreground/40 animate-spin-slow" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
