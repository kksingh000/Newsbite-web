import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { MessageCircle, Twitter, Instagram, Youtube, RedoDot as Reddit, Hexagon, Globe, ShieldCheck, Apple, Play, Smartphone } from "lucide-react";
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
      title: "Company",
      links: [
        { label: "Our Story", href: "/our-story" },
        { label: "The Team", href: "/team" },
        { label: "Careers", href: "/careers" },
        { label: "Media Kit", href: "/media" }
      ]
    },
    {
      title: "Legal",
      links: [
        { label: "Privacy Policy", href: "/privacy-policy" },
        { label: "Terms of Use", href: "/terms-of-service" },
        { label: "Cookie Policy", href: "/cookie-policy" },
        { label: "Sitemap", href: "/sitemap" }
      ]
    }
  ];

  return (
    <footer className="bg-background text-foreground border-t border-border/40 pt-20 pb-10 overflow-hidden relative">
      <div className="mx-auto max-w-[1440px] px-6 sm:px-12 lg:px-16 relative z-10">

        {/* Global Structural Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12">

          {/* COL 1: BRAND AUTHORITY (3 Cols) */}
          <div className="lg:col-span-3 flex flex-col justify-between">
            <div className="space-y-6">
              <Link href="/" className="flex flex-col items-start gap-4 group">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent rounded-sm flex items-center justify-center shadow-lg shadow-accent/20 transition-all duration-700">
                    <span className="text-white font-serif font-black text-2xl">NB</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-serif font-black tracking-tighter uppercase leading-none">NewsBite</span>
                    <span className="text-[9px] font-black uppercase tracking-[0.4em] text-accent mt-1">Global Bureau Service</span>
                  </div>
                </div>
              </Link>

              <p className="text-muted-foreground font-medium leading-relaxed font-serif italic border-l-2 border-accent/20 pl-6 text-sm">
                Forging the future of global journalism. Verified news, cinematic editorial, and precision reporting.
              </p>
            </div>

            <div className="flex flex-row items-start gap-16 mt-10">
              {/* Social Media */}
              <div className="shrink-0">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 mb-3">Connect</p>
                <div className="grid grid-cols-4 gap-3">
                  {socialLinks.map(({ icon: Icon, href, label, style }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-10 h-10 rounded-sm bg-muted/20 border border-border/40 flex items-center justify-center text-muted-foreground transition-all duration-500 hover:bg-accent hover:text-white hover:border-accent`}
                      title={label}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2.5} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Mobile App Downloads */}
              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/50 mb-3">Mobile Edition</p>
                <div className="flex flex-row gap-3">
                  {/* App Store - Temporarily Disabled */}
                  <Link
                    href="https://newsbite.in/"
                    target="_blank"
                    className="group flex items-center gap-3 px-4 py-2.5 bg-foreground text-background border border-foreground rounded-sm hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 shadow-xl shadow-transparent hover:shadow-accent/20 w-full sm:w-auto"
                    title="Download on the App Store"
                  >
                    <Apple className="w-5 h-5 fill-current" />
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[8px] font-bold uppercase tracking-wider opacity-60 mb-0.5">Download on the</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">App Store</span>
                    </div>
                  </Link>

                  {/* Google Play */}
                  <Link
                    href="https://play.google.com/store/apps/details?id=com.krishanx20033.newsbiteapp"
                    target="_blank"
                    className="group flex items-center gap-3 px-4 py-2.5 bg-foreground text-background border border-foreground rounded-sm hover:bg-accent hover:border-accent hover:text-white transition-all duration-300 shadow-xl shadow-transparent hover:shadow-accent/20 w-full sm:w-auto"
                    title="Download on the Play Store"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    <div className="flex flex-col text-left leading-none">
                      <span className="text-[8px] font-bold uppercase tracking-wider opacity-60 mb-0.5">Get it on</span>
                      <span className="text-[10px] font-black uppercase tracking-widest">Google Play</span>
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* COL 2: NAVIGATION (5 Cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 md:grid-cols-3 gap-8">
            {navGroups.map((group) => (
              <div key={group.title} className="space-y-6">
                <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-foreground border-l-4 border-accent pl-4 leading-none h-4 flex items-center">
                  {group.title}
                </h4>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        prefetch={false}
                        className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 hover:text-accent transition-all flex items-center gap-3 group/link"
                      >
                        <span className="w-1 h-1 bg-border rounded-full group-hover/link:bg-accent transition-all" />
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* COL 3: NEWSLETTER (4 Cols) */}
          <div className="lg:col-span-4 pl-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-border/40 pt-10 lg:pt-0">
            <NewsletterForm variant="footer" />
          </div>
        </div>

        {/* INTEL SIGNATURE & LEGAL */}
        <div className="pt-8 border-t border-border/40 flex flex-col xl:flex-row items-center justify-between gap-8">
          <div className="flex flex-wrap justify-center xl:justify-start gap-10">
            <Link href="/advertise" prefetch={false} className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-all duration-500">
              Advertise
            </Link>
            <Link href="/contact" prefetch={false} className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-all duration-500">
              Contact Us
            </Link>
            <Link href="/news" className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-all duration-500">
              Live Updates
            </Link>
            <Link href="/status" prefetch={false} className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground hover:text-accent transition-all duration-500">
              Status
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 p-6 bg-muted/20 rounded-sm border border-border/40">
            <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
              <ShieldCheck size={14} className="text-accent" />
              <span> ALL RIGHTS RESERVED © {new Date().getFullYear()}</span>
            </div>
            <div className="w-px h-4 bg-border/40 hidden md:block" />
            <div className="flex items-center gap-4">
              <span className="text-[9px] font-black uppercase tracking-widest text-accent px-3 py-1 bg-accent/5 border border-accent/20">System Ver. 3.0.0-PRO</span>
              <Globe size={14} className="text-muted-foreground/30" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
