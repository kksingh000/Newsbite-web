import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { MessageCircle, Twitter, Instagram, Youtube, RedoDot as Reddit } from "lucide-react";
import Link from "next/link";

export const Footer = () => {
  const socialLinks = [
    {
      icon: MessageCircle,
      href: "https://whatsapp.com/channel/0029VbAFleF84OmGwXijc91T",
      label: "WhatsApp",
      color: "hover:text-green-600",
    },
    { icon: Twitter, href: "https://x.com/newsbite_in", label: "X", color: "hover:text-blue-500" },
    {
      icon: Instagram,
      href: "https://www.instagram.com/newsbite_in",
      label: "Instagram",
      color: "hover:text-pink-600",
    },
    { icon: Youtube, href: "https://www.youtube.com/@newsbite_in", label: "YouTube", color: "hover:text-red-600" },
    { icon: Reddit, href: "https://www.reddit.com/user/newsbite_in/", label: "Reddit", color: "hover:text-orange-600" },
  ]

  return (
    <footer className="bg-background text-foreground border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        {/* Newsletter Section */}
        <NewsletterForm />

        {/* Main Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Categories</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Entertainment</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Technology</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Business</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-primary transition-colors">Culture</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/our-story" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/team" className="text-muted-foreground hover:text-primary transition-colors">Team</Link></li>
              <li><Link href="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Legal</h4>
            <ul className="space-y-3">
              <li><Link href="/privacy-policy" className="text-muted-foreground hover:text-primary transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms-of-service" className="text-muted-foreground hover:text-primary transition-colors">Terms of Service</Link></li>
              <li><Link href="/cookie-policy" className="text-muted-foreground hover:text-primary transition-colors">Cookie Policy</Link></li>
              <li><Link href="/sitemap" className="text-muted-foreground hover:text-primary transition-colors">Sitemap</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6 text-foreground">Follow Us</h4>
            <div className="flex flex-wrap gap-4">
              {socialLinks.map(({ icon: Icon, href, label, color }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className={`w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground transition-all duration-300 ${color} hover:bg-muted/80`}
                  title={label}
                >
                  <Icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-border mb-8"></div>

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 text-center md:text-left">
          <div>
            <p className="text-muted-foreground">
              © {new Date().getFullYear()} <span className="font-bold text-primary">NewsBite</span>. All rights reserved.
            </p>
          </div>
          <div className="flex flex-col md:flex-row gap-6 text-sm text-muted-foreground justify-center md:justify-end">
            <a href="#" className="hover:text-foreground transition-colors">Advertise with us</a>
            <a href="#" className="hover:text-foreground transition-colors">Report an issue</a>
            <a href="#" className="hover:text-foreground transition-colors">RSS Feed</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
