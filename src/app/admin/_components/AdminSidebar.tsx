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
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Overview", href: "/admin", icon: LayoutDashboard },
  { name: "Get News/Articles", href: "/admin/news-review", icon: Rss },
  { name: "Drafts", href: "/admin/drafts", icon: FileText },
  { name: "Articles", href: "/admin/article", icon: FileText },
  { name: "News", href: "/admin/news", icon: Newspaper },
  { name: "Categories", href: "/admin/categories", icon: Layers },
  { name: "Polls", href: "/admin/polls", icon: Vote },
  { name: "Reports", href: "/admin/reports", icon: Flag },
  { name: "Insights", href: "/admin/insights", icon: TrendingUp },
  { name: "Advertisements", href: "/admin/ads", icon: Megaphone },
  { name: "Profiles", href: "/admin/profile", icon: FileText },
];

interface SidebarProps {
  isCollapsed: boolean;
  setIsCollapsed: (value: boolean) => void;
  isOpen: boolean;
  setIsOpen: (value: boolean) => void;
}

export function AdminSidebar({ isCollapsed, setIsCollapsed, isOpen, setIsOpen }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuthContext();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <aside className={cn(
      "fixed inset-y-0 left-0 z-[60] flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-500 ease-in-out lg:static lg:translate-x-0 overflow-hidden",
      isCollapsed ? "lg:w-24 w-80" : "w-80",
      isOpen ? "translate-x-0" : "-translate-x-full"
    )}>
      {/* Header - Brand Identity */}
      <div className={cn(
        "p-6 flex items-center border-b border-sidebar-border/50",
        isCollapsed ? "justify-center" : "justify-between"
      )}>
        <Link href="/" className="flex items-center gap-4 group">
          <div className="w-11 h-11 bg-primary rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-all duration-500 shadow-xl shadow-primary/30">
            <span className="text-white font-heading font-black text-2xl">N</span>
          </div>
          {!isCollapsed && (
            <div className="animate-in fade-in slide-in-from-left-4 duration-500">
              <h1 className="text-xl font-heading font-black tracking-tighter text-sidebar-foreground">
                NEWS<span className="text-accent">BITE</span>
              </h1>
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Admin Portal</p>
            </div>
          )}
        </Link>
      </div>

      {/* Navigation - Premium List */}
      <nav className="flex-1 overflow-y-auto px-4 py-8 custom-scrollbar space-y-8">
        <div>
          {!isCollapsed && (
            <p className="px-4 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 mb-6 animate-in fade-in duration-500">
              System Console
            </p>
          )}
          <div className="space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all duration-300 group relative",
                    isActive
                      ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/30"
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <item.icon className={cn(
                    "w-5 h-5 transition-all duration-300 group-hover:scale-110 shrink-0",
                    isActive ? "text-white" : "text-accent"
                  )} />
                  {!isCollapsed && (
                    <span className="animate-in fade-in slide-in-from-left-2 duration-300">
                      {item.name}
                    </span>
                  )}
                  {isActive && !isCollapsed && (
                    <div className="absolute right-4 animate-in fade-in zoom-in duration-300">
                      <ChevronRight size={16} className="opacity-50" />
                    </div>
                  )}

                  {/* Tooltip for collapsed state */}
                  {isCollapsed && (
                    <div className="absolute left-full ml-4 px-3 py-2 bg-zinc-900 text-white text-[10px] font-black uppercase tracking-widest rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all duration-300 translate-x-2 group-hover:translate-x-0 z-50 whitespace-nowrap border border-white/10 shadow-2xl">
                      {item.name}
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="pt-8 border-t border-sidebar-border/50">
          {!isCollapsed && (
            <p className="px-4 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/50 mb-6">
              Administrative
            </p>
          )}
          <Link
            href="/admin/settings"
            className={cn(
              "flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all duration-300 group relative",
              pathname === "/admin/settings"
                ? "bg-primary text-primary-foreground shadow-2xl shadow-primary/30"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            )}
          >
            <Settings className="w-5 h-5 text-accent shrink-0" />
            {!isCollapsed && (
              <span className="animate-in fade-in duration-300">Control Center</span>
            )}
          </Link>
        </div>
      </nav>

      {/* Footer - Professional Logout */}
      <div className="p-6 border-t border-sidebar-border/50 bg-sidebar/50 backdrop-blur-md">
        <Button
          variant="ghost"
          onClick={handleLogout}
          className={cn(
            "w-full flex items-center gap-4 h-14 rounded-2xl text-destructive hover:bg-destructive/10 transition-all duration-300 overflow-hidden",
            isCollapsed ? "justify-center p-0" : "px-4"
          )}
        >
          <div className="w-10 h-10 shrink-0 rounded-xl bg-destructive/10 flex items-center justify-center text-destructive transition-colors">
            <LogOut size={18} />
          </div>
          {!isCollapsed && (
            <span className="font-bold animate-in fade-in duration-300">End Session</span>
          )}
        </Button>
      </div>
    </aside>
  );
}
