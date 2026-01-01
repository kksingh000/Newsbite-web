"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X, Bell, User as UserIcon, Shield, Search, Globe, TrendingUp, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useAuthContext } from "@/providers/AuthProvider"
import { Category } from "@/types/category"
import { NotificationPopover } from "@/components/NotificationPopover"
import { getImageUrl } from "@/lib/utils"
import { motion, AnimatePresence } from "framer-motion"

import { GlobalTicker } from "@/components/GlobalTicker";
import { BureauSelector } from "@/components/BureauSelector";

interface NavbarProps {
  categories: Category[];
}

const Navbar: React.FC<NavbarProps> = ({ categories }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { user, isLoggedIn, logout } = useAuthContext();
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSignOut = async () => {
    await logout();
    router.refresh();
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] font-sans">
      {/* --- TOP BAR: THE TICKER --- */}
      <div className="hidden md:block">
        <GlobalTicker />
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <nav className={`transition-all duration-500 border-b ${isScrolled
        ? "bg-background/80 backdrop-blur-3xl py-2 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.1)] border-border/40"
        : "bg-background py-6 border-transparent"
        }`}>
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">

          {/* Left: Mobile Toggle & Desktop Categories (Left Part) */}
          <div className="flex items-center gap-4 lg:flex-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden rounded-full hover:bg-muted"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={22} />}
            </Button>

            <div className="hidden lg:flex items-center gap-1">
              {/* Bureau Selector Mockup */}
              <div className="mr-4 pr-4 border-r border-border/40">
                <BureauSelector />
              </div>

              {categories.slice(0, 3).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/news?category=${cat.name}`}
                  className="px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-all relative group"
                >
                  {cat.name}
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
              ))}
            </div>
          </div>

          {/* Center: Branding (The Core) */}
          <Link href="/" className="flex flex-col items-center gap-0 group px-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center shadow-lg shadow-accent/20 group-hover:-rotate-[10deg] transition-all duration-500">
                <span className="text-white font-serif font-black text-2xl mt-0.5">N</span>
              </div>
              <span className="text-3xl font-serif font-black tracking-tighter text-foreground">
                NEWS<span className="text-accent">BITE</span>
              </span>
            </motion.div>
            <span className="hidden md:block text-[9px] font-black uppercase tracking-[0.5em] text-muted-foreground/60 mt-1.5 peer-hover:text-accent transition-colors">
              Bureaus Edition
            </span>
          </Link>

          {/* Right: Actions & Desktop Categories (Right Part) */}
          <div className="flex items-center justify-end gap-3 lg:flex-1">
            <div className="hidden lg:flex items-center gap-1 mr-4 border-r border-border/50 pr-4">
              {categories.slice(3, 5).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/news?category=${cat.name}`}
                  className="px-4 py-2 text-[11px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-accent transition-all relative group"
                >
                  {cat.name}
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <NotificationPopover />
              <div className="h-6 w-px bg-border/40 mx-1 hidden sm:block" />
              <ModeToggle />

              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="relative p-1 rounded-full hover:ring-2 ring-accent/30 transition-all ml-2 outline-none">
                      <Avatar className="h-9 w-9 border-2 border-background shadow-md">
                        <AvatarImage src={getImageUrl(user?.avatar_url)} className="object-cover" />
                        <AvatarFallback className="bg-accent/10 text-accent font-black text-[10px]">
                          {(user?.display_name || user?.name || user?.email)?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 mt-4 p-3 rounded-2xl glass-card border-white/10 shadow-3xl">
                    <div className="px-3 py-3 mb-2 flex items-center gap-3 bg-muted/40 rounded-xl">
                      <Avatar className="h-10 w-10 border border-border/50">
                        <AvatarImage src={getImageUrl(user?.avatar_url)} />
                        <AvatarFallback className="bg-accent/10 text-accent font-black">
                          {(user?.display_name || user?.name)?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <p className="text-sm font-black truncate">{user?.display_name || user?.name || 'User'}</p>
                        <p className="text-[10px] text-muted-foreground truncate font-bold uppercase tracking-wider">{user?.role}</p>
                      </div>
                    </div>
                    <DropdownMenuItem onClick={() => router.push("/profile")} className="rounded-xl py-2.5 font-bold text-xs cursor-pointer">
                      <UserIcon className="mr-2 h-4 w-4" /> Account Settings
                    </DropdownMenuItem>
                    {user?.role === 'ADMIN' && (
                      <DropdownMenuItem onClick={() => router.push("/admin")} className="rounded-xl py-2.5 font-black text-[10px] text-accent uppercase tracking-widest cursor-pointer bg-accent/5 mt-1 border border-accent/10">
                        <Shield className="mr-2 h-4 w-4" /> Editorial Dashboard
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator className="my-2 opacity-30" />
                    <DropdownMenuItem onClick={handleSignOut} className="rounded-xl py-2.5 text-xs font-bold text-destructive focus:bg-destructive/10 cursor-pointer">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => router.push("/login")}
                  className="bg-zinc-950 dark:bg-accent text-white hover:bg-zinc-900 rounded-sm px-6 py-5 font-black text-[10px] uppercase tracking-[0.2em] shadow-xl transition-all hover:scale-[1.02] active:scale-95 h-auto ml-2 hidden sm:flex"
                >
                  Join the Network
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* --- TRENDING TOPICS SUB-BAR --- */}
      <div className="bg-background/40 backdrop-blur-md border-b border-border/20 py-2 hidden lg:block overflow-hidden transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-8 flex items-center gap-10">
          <div className="flex items-center gap-2 shrink-0">
            <TrendingUp size={12} className="text-accent" />
            <span className="text-[9px] font-black uppercase tracking-widest text-foreground">Trending:</span>
          </div>
          <div className="flex items-center gap-6 overflow-hidden">
            {[...categories]
              .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
              .slice(0, 10)
              .map((cat) => (
                <Link
                  key={cat.id}
                  href={`/news?category=${cat.name}`}
                  className="text-[10px] font-bold text-muted-foreground hover:text-accent transition-colors whitespace-nowrap"
                >
                  #{cat.name.replace(/\s+/g, '')}
                </Link>
              ))}
          </div>
          <div className="ml-auto">
            <Link href="/news" className="text-[9px] font-black uppercase tracking-widest text-accent hover:underline underline-offset-4">
              View All Dispatch
            </Link>
          </div>
        </div>
      </div>

      {/* --- MOBILE OVERLAY --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-[72px] bg-background/95 backdrop-blur-3xl z-50 lg:hidden"
          >
            <div className="p-8 space-y-6 flex flex-col items-center">
              <Link
                href="/"
                onClick={() => setIsMenuOpen(false)}
                className="text-4xl font-heading font-black tracking-tighter"
              >
                HOME
              </Link>
              <div className="h-px w-12 bg-accent" />
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/news?category=${cat.name}`}
                  onClick={() => setIsMenuOpen(false)}
                  className="text-2xl font-black uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                >
                  {cat.name}
                </Link>
              ))}
              <div className="pt-10 w-full max-w-xs">
                {isLoggedIn ? (
                  <Button
                    variant="destructive"
                    className="w-full rounded-2xl p-8 font-black uppercase tracking-widest text-[10px]"
                    onClick={handleSignOut}
                  >
                    Logout
                  </Button>
                ) : (
                  <Button
                    className="w-full rounded-2xl p-8 font-black uppercase tracking-widest text-[10px]"
                    onClick={() => { router.push("/login"); setIsMenuOpen(false); }}
                  >
                    Sign In
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
