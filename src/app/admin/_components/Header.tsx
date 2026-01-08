import { useState } from "react";
import { Search, Bell, User, Settings as SettingsIcon, Menu, PanelLeftClose, PanelLeft } from "lucide-react";

import { GlobalSearchBar } from "@/components/dashboard/GlobalSearchBar";
import { NotificationPopover } from "@/components/NotificationPopover";
import { ModeToggle } from "@/components/mode-toggle";
import { useAuthContext } from "@/providers/AuthProvider";
import { getImageUrl, cn } from "@/lib/utils";
import { useRouter } from "next/navigation";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface HeaderProps {
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (value: boolean) => void;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (value: boolean) => void;
}

export default function Header({
  isSidebarCollapsed,
  setIsSidebarCollapsed,
  isSidebarOpen,
  setIsSidebarOpen
}: HeaderProps) {
  const { user } = useAuthContext();
  const router = useRouter();
  const [showMobileSearch, setShowMobileSearch] = useState(false);

  return (
    <header className="h-20 bg-background/80 backdrop-blur-xl border-b border-border/50 px-4 md:px-8 flex items-center justify-between sticky top-0 z-40 transition-all duration-300">
      {/* Mobile Search Overlay */}
      {showMobileSearch && (
        <div className="absolute inset-x-0 inset-y-0 bg-background z-50 px-4 flex items-center gap-2 md:hidden animate-in slide-in-from-top duration-300">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setShowMobileSearch(false)}
            className="shrink-0 rounded-xl"
          >
            <PanelLeftClose size={20} className="rotate-180 text-muted-foreground" />
          </Button>
          <div className="flex-1">
            <GlobalSearchBar
              mode="admin"
              placeholder="Search admin portal..."
              className="w-full h-11"
              autoFocus={true}
            />
          </div>
        </div>
      )}
      {/* Left Section: Toggles & Logo (Logo on Mobile) */}
      <div className={cn("flex items-center gap-4 transition-opacity", showMobileSearch ? "opacity-0 invisible md:opacity-100 md:visible" : "opacity-100 visible")}>
        {/* Mobile Menu Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden h-10 w-10 rounded-xl hover:bg-muted"
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
        >
          <Menu size={20} className="text-foreground" />
        </Button>

        {/* Desktop Collapse Toggle */}
        <Button
          variant="ghost"
          size="icon"
          className="hidden lg:flex h-10 w-10 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground transition-all duration-300"
          onClick={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        >
          {isSidebarCollapsed ? <PanelLeft size={20} /> : <PanelLeftClose size={20} />}
        </Button>

        <div className="h-6 w-px bg-border/50 hidden lg:block mx-2" />

        {/* Mobile Logo Visibility */}
        <div className="flex lg:hidden items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-heading font-black text-sm">N</span>
          </div>
          <span className="text-sm font-black tracking-tighter hidden sm:block">ADMIN</span>
        </div>
      </div>

      {/* Search Bar - Hidden on very small screens */}
      <div className="flex-1 max-w-xl group mx-4 hidden md:block">
        <GlobalSearchBar
          mode="admin"
          placeholder="Search reports, articles, users..."
          className="w-full"
        />
      </div>

      {/* Right Actions */}
      <div className={cn("flex items-center gap-2 md:gap-6 transition-opacity", showMobileSearch ? "opacity-0 invisible md:opacity-100 md:visible" : "opacity-100 visible")}>
        <div className="flex items-center gap-1 md:gap-2">
          {/* Mobile Search Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-10 w-10 rounded-xl hover:bg-muted text-muted-foreground hover:text-foreground"
            onClick={() => setShowMobileSearch(true)}
          >
            <Search size={20} />
          </Button>

          <NotificationPopover />

          <Button
            variant="ghost"
            size="icon"
            className="h-10 w-10 md:h-11 md:w-11 rounded-2xl hover:bg-muted text-muted-foreground hover:text-foreground hidden sm:flex"
            onClick={() => router.push("/admin/settings")}
          >
            <SettingsIcon size={20} />
          </Button>

          <div className="h-6 w-px bg-border/50 mx-1 md:mx-2" />
          <ModeToggle />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="p-1 rounded-2xl hover:bg-muted transition-all">
              <div className="flex items-center gap-3">
                <Avatar className="h-9 w-9 md:h-10 md:w-10 rounded-xl border-2 border-background shadow-lg">
                  <AvatarImage src={getImageUrl(user?.avatar_url)} />
                  <AvatarFallback className="bg-accent/10 text-accent font-black">
                    {user?.name?.[0] || user?.email?.[0] || "A"}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden lg:block text-left">
                  <p className="text-sm font-black text-foreground leading-tight">{user?.name || "Admin"}</p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest leading-tight">Master Admin</p>
                </div>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 mt-2 p-2 rounded-2xl bg-popover/95 backdrop-blur-xl border border-border/50 shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <DropdownMenuLabel className="px-3 py-2">
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 mb-1">Authenticated As</p>
              <p className="text-sm font-black truncate">{user?.email}</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border/50" />
            <DropdownMenuItem className="rounded-xl flex items-center gap-3 cursor-pointer py-3 hover:bg-accent/10 transition-colors" onClick={() => router.push('/admin/profile')}>
              <User size={18} className="text-accent" />
              <span className="font-bold">Profile Dashboard</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl flex items-center gap-3 cursor-pointer py-3 hover:bg-accent/10 transition-colors" onClick={() => router.push('/admin/settings')}>
              <SettingsIcon size={18} className="text-accent" />
              <span className="font-bold">System Management</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
