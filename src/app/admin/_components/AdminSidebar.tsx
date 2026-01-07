"use client";

import {
  LayoutDashboard,
  FileText,
  Newspaper,
  Layers,
  Vote,
  TrendingUp,
  Settings,
  LogOut,
  ChevronRight,
  Megaphone,
  Flag,
  Rss
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuthContext } from "@/providers/AuthProvider";
import { Button } from "@/components/ui/button";

const navItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Articles", href: "/admin/article", icon: FileText },
  { name: "News Review", href: "/admin/news-review", icon: Rss },
  { name: "News Items", href: "/admin/news", icon: Newspaper },
  { name: "Drafts", href: "/admin/drafts", icon: FileText },
  { name: "Categories", href: "/admin/categories", icon: Layers },
  { name: "Polls", href: "/admin/polls", icon: Vote },
  { name: "Reports", href: "/admin/reports", icon: Flag },
  { name: "Insights", href: "/admin/insights", icon: TrendingUp },
  { name: "Advertisements", href: "/admin/ads", icon: Megaphone },
  { name: "Profiles", href: "/admin/profile", icon: FileText },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuthContext();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <aside className="w-72 bg-sidebar border-r border-sidebar-border flex flex-col h-screen text-sidebar-foreground transition-all duration-300">
      {/* Header - Brand Identity */}
      <div className="p-8 border-b border-sidebar-border/50">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-lg shadow-primary/20">
            <span className="text-white font-heading font-black text-xl">N</span>
          </div>
          <div>
            <h1 className="text-lg font-heading font-black tracking-tighter">
              NEWS<span className="text-accent">BITE</span>
            </h1>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Admin Portal</p>
          </div>
        </Link>
      </div>

      {/* Navigation - Premium List */}
      <nav className="flex-1 overflow-y-auto px-4 py-8">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3.5 rounded-2xl text-sm font-bold transition-all group ${isActive
                  ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
                  : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  }`}
              >
                <div className="flex items-center gap-4">
                  <item.icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? "text-white" : "text-accent"}`} />
                  {item.name}
                </div>
                {isActive && <ChevronRight size={16} className="opacity-50" />}
              </Link>
            );
          })}
        </div>

        <div className="mt-12 pt-8 border-t border-sidebar-border/50">
          <p className="px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Settings</p>
          <Link
            href="/admin/settings"
            className={`flex items-center gap-4 px-4 py-3.5 rounded-2xl text-sm font-bold transition-all ${pathname === "/admin/settings"
              ? "bg-primary text-primary-foreground shadow-xl shadow-primary/20"
              : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              }`}
          >
            <Settings className="w-5 h-5 text-accent" />
            Control Center
          </Link>
        </div>
      </nav>

      {/* Footer - Professional Logout */}
      <div className="p-6 border-t border-sidebar-border/50">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="w-full flex items-center justify-start gap-4 h-14 rounded-2xl text-destructive hover:bg-destructive/10 hover:text-destructive group transition-all"
        >
          <div className="p-2 rounded-xl bg-destructive/10 group-hover:bg-destructive text-destructive group-hover:text-white transition-colors">
            <LogOut size={18} />
          </div>
          <span className="font-bold">End Session</span>
        </Button>
      </div>
    </aside>
  );
}
