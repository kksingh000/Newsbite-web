"use client"

import { Search, Bell, User, Settings as SettingsIcon } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";
import { useAuthContext } from "@/providers/AuthProvider";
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

export default function Header() {
  const { user } = useAuthContext();

  return (
    <header className="h-20 bg-background/80 backdrop-blur-md border-b border-border/50 px-8 flex items-center justify-between sticky top-0 z-40">
      {/* Search Bar - Sophisticated Layout */}
      <div className="flex-1 max-w-xl group">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
          <input
            type="text"
            placeholder="Search dashboard, articles, or users..."
            className="w-full h-11 pl-12 pr-4 rounded-2xl bg-muted/50 border-none focus:ring-2 focus:ring-accent/50 transition-all font-medium text-sm"
          />
        </div>
      </div>

      {/* Right Actions - Icons & Profile */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative h-11 w-11 rounded-2xl hover:bg-muted text-muted-foreground hover:text-foreground">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full border-2 border-background shadow-lg shadow-accent/20" />
          </Button>

          <Button variant="ghost" size="icon" className="h-11 w-11 rounded-2xl hover:bg-muted text-muted-foreground hover:text-foreground hidden sm:flex">
            <SettingsIcon size={20} />
          </Button>

          <div className="h-6 w-px bg-border/50 mx-2" />
          <ModeToggle />
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="p-1 rounded-2xl hover:bg-muted transition-all">
              <div className="flex items-center gap-3">
                <Avatar className="h-10 w-10 rounded-xl border-2 border-background shadow-lg">
                  <AvatarImage src={user?.avatar_url} />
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
          <DropdownMenuContent align="end" className="w-56 mt-2 p-2 rounded-2xl border-border/50 shadow-2xl">
            <DropdownMenuLabel className="px-2 py-2">
              <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">My Account</p>
            </DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="rounded-xl flex items-center gap-3 cursor-pointer py-3">
              <User size={18} className="text-accent" />
              <span className="font-bold">Profile Settings</span>
            </DropdownMenuItem>
            <DropdownMenuItem className="rounded-xl flex items-center gap-3 cursor-pointer py-3">
              <SettingsIcon size={18} className="text-accent" />
              <span className="font-bold">System Config</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}