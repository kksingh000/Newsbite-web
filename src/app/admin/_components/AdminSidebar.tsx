"use client";

import {
  HomeIcon,
  NewspaperIcon,
  UsersIcon,
  QuestionMarkCircleIcon,
  CurrencyDollarIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Overview", href: "/admin", icon: HomeIcon },
  { name: "Article", href: "/admin/article", icon: NewspaperIcon },
  { name: "News", href: "/admin/news", icon: UsersIcon },
  { name: "Category", href: "/admin/categories", icon: QuestionMarkCircleIcon },
  { name: "Poll", href: "/admin/polls", icon: CurrencyDollarIcon },
  { name: "Insight", href: "/admin/insights", icon: CurrencyDollarIcon },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border flex flex-col h-screen text-sidebar-foreground">
      {/* Header */}
      <div className="flex items-center gap-2 px-4 py-5 border-b border-sidebar-border">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground font-bold">
          AD
        </div>
        <div className="flex flex-col">
          <h1 className="text-sm font-semibold">
            Admin Panel
          </h1>
          <p className="text-xs text-sidebar-foreground/70">Dashboard</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                >
                  <item.icon className="w-5 h-5 shrink-0" />
                  {item.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Footer */}
      <div className="border-t border-sidebar-border p-4 text-xs text-center text-sidebar-foreground/50">
        © 2025 Admin
      </div>
    </aside>
  );
}
