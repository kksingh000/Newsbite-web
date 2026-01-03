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
import { SearchOverlay } from "@/components/dashboard/SearchOverlay";

interface NavbarProps {
  categories: Category[];
}

const Navbar: React.FC<NavbarProps> = ({ categories }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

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

          {/* Left Block: Menu + Logo (Mobile) / Bureau (Desktop) */}
          <div className="flex-1 flex items-center gap-2 lg:gap-4 overflow-hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden rounded-full hover:bg-muted relative z-[110]"
            >
              <motion.div
                animate={{ rotate: isMenuOpen ? 90 : 0 }}
                transition={{ duration: 0.2 }}
              >
                {isMenuOpen ? <X size={20} className="text-accent" /> : <Menu size={20} />}
              </motion.div>
            </Button>

            {/* Mobile Branding (Shifted Left) */}
            <Link href="/" className="lg:hidden flex items-center gap-1.5 group pr-2">
              <div className="w-7 h-7 bg-accent rounded-sm flex items-center justify-center shadow-lg shadow-accent/20 group-hover:-rotate-3 transition-all">
                <span className="text-white font-serif font-black text-base mt-0.5">N</span>
              </div>
              <span className="text-lg font-serif font-black tracking-tighter text-foreground whitespace-nowrap">
                NEWS<span className="text-accent">BITE</span>
              </span>
            </Link>

            <div className="hidden lg:flex items-center gap-1 shrink-0 pr-4 border-r border-border/40">
              <BureauSelector />
            </div>

            <div className="hidden lg:flex items-center gap-1 shrink-0">
              <Link href="/news" className="px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:text-accent transition-all relative group font-sans">
                NEWS
                <span className="absolute bottom-1.5 left-3 right-3 h-[1.5px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
              <Link href="/articles" className="px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-foreground hover:text-accent transition-all relative group font-sans">
                ARTICLES
                <span className="absolute bottom-1.5 left-3 right-3 h-[1.5px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            </div>
          </div>

          {/* Center Block: Branding (Desktop Only - Perfectly Centered) */}
          <div className="flex-none hidden lg:flex justify-center px-4 lg:px-12">
            <Link href="/" className="flex flex-col items-center gap-0 group px-2 text-center">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex items-center gap-1.5 lg:gap-2.5"
              >
                <div className="w-9 h-9 bg-accent rounded-sm flex items-center justify-center shadow-lg shadow-accent/20 group-hover:-rotate-3 transition-all duration-500 shrink-0">
                  <span className="text-white font-serif font-black text-xl mt-0.5">N</span>
                </div>
                <span className="text-3xl font-serif font-black tracking-tighter text-foreground whitespace-nowrap">
                  NEWS<span className="text-accent">BITE</span>
                </span>
              </motion.div>
              <span className="hidden lg:block text-[6.5px] font-black uppercase tracking-[0.8em] text-muted-foreground/30 mt-1.5 transition-colors">
                Bureaus Edition
              </span>
            </Link>
          </div>

          {/* Right Block: Auto-Scrolling Categories (Desktop) & Actions */}
          <div className="flex-1 flex items-center justify-end gap-1 lg:gap-4 min-w-0">
            {/* Desktop Only: Infinite Marquee Categories (Maximized space on right) */}
            <div className="hidden lg:flex flex-1 min-w-0 items-center overflow-hidden relative mx-4 h-full">
              {/* Fade Masks for smooth entry/exit */}
              <div className="absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
              <div className="absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background via-background/80 to-transparent z-10" />

              <div className="flex items-center gap-6 animate-marquee whitespace-nowrap">
                {/* Double the categories for seamless looping 0% -> -50% */}
                {[...categories, ...categories, ...categories].map((cat, idx) => (
                  <Link
                    key={`${cat.id}-${idx}`}
                    href={`/news?category=${cat.name}`}
                    className="px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] text-muted-foreground hover:text-accent transition-all relative group font-sans shrink-0"
                  >
                    {cat.name}
                    <span className="absolute bottom-1.5 left-4 right-4 h-[1.5px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                  </Link>
                ))}
              </div>
            </div>

            {/* Actions: Grouped consistently */}
            <div className="flex items-center gap-1 lg:gap-2 lg:border-l lg:border-border/40 lg:pl-6 shrink-0 px-1">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 lg:p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-accent outline-none flex items-center justify-center shrink-0"
                aria-label="Open search"
              >
                <Search size={18} strokeWidth={2.5} />
              </button>

              <div className="flex items-center shrink-0">
                <NotificationPopover />
              </div>

              <div className="h-5 w-px bg-border/20 mx-1 hidden lg:block shrink-0" />

              <div className="hidden lg:block shrink-0">
                <ModeToggle />
              </div>

              {isLoggedIn ? (
                <div className="flex items-center pl-1">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="relative flex items-center justify-center p-1 rounded-full hover:ring-2 ring-accent/30 transition-all outline-none shrink-0 border-none bg-transparent group">
                        <div className="relative p-[2px] rounded-full bg-gradient-to-tr from-accent/20 to-accent/5 overflow-visible">
                          <Avatar className="h-7 w-7 lg:h-9 lg:w-9 border-2 border-background shadow-sm">
                            <AvatarImage src={getImageUrl(user?.avatar_url)} className="object-cover" />
                            <AvatarFallback className="bg-accent/10 text-accent font-black text-[10px]">
                              {(user?.display_name || user?.name || user?.email)?.[0]?.toUpperCase() || "U"}
                            </AvatarFallback>
                          </Avatar>
                        </div>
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
                </div>
              ) : (
                <Button
                  onClick={() => router.push("/login")}
                  className="bg-zinc-950 dark:bg-accent text-white hover:bg-zinc-900 rounded-sm px-3 lg:px-6 py-2.5 lg:py-5 font-black text-[9px] lg:text-[10px] uppercase tracking-[0.2em] shadow-xl transition-all hover:scale-[1.02] active:scale-95 h-auto ml-1 lg:ml-2 flex shrink-0"
                >
                  Join NB
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* --- TRENDING TOPICS SUB-BAR --- */}
      <div className="bg-background/40 backdrop-blur-md border-b border-border/20 py-2 transition-all duration-300">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 flex items-center gap-6 lg:gap-10">
          <div className="flex items-center gap-2 shrink-0">
            <TrendingUp size={12} className="text-accent" />
            <span className="text-[9px] font-black uppercase tracking-widest text-foreground">Trending:</span>
          </div>
          <div className="flex-1 relative flex items-center overflow-hidden">
            {/* Fade masks for the sub-bar */}
            <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-background/40 to-transparent z-10 lg:hidden" />
            <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-background/40 to-transparent z-10 lg:hidden" />

            <div className="flex items-center gap-4 lg:gap-8 overflow-x-auto no-scrollbar scroll-smooth flex-1 mask-fade-right">
              {[...categories]
                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                .slice(0, 15)
                .map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/news?category=${cat.name}`}
                    className="text-[10px] font-bold text-muted-foreground hover:text-accent transition-colors whitespace-nowrap shrink-0"
                  >
                    #{cat.name.replace(/\s+/g, '')}
                  </Link>
                ))}
            </div>
          </div>
          <div className="ml-auto hidden sm:block shrink-0">
            <Link href="/news" className="text-[9px] font-black uppercase tracking-widest text-accent hover:underline underline-offset-4">
              View All Dispatch
            </Link>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-0 pt-24 pb-12 px-6 bg-background/98 backdrop-blur-3xl z-[100] lg:hidden overflow-y-auto"
          >
            {/* Mobile Branding */}
            <div className="flex flex-col items-center mb-12">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="flex items-center gap-2">
                <div className="w-8 h-8 bg-accent rounded-sm flex items-center justify-center">
                  <span className="text-white font-serif font-black text-lg">N</span>
                </div>
                <span className="text-2xl font-serif font-black tracking-tighter">NEWSBITE</span>
              </Link>
              <span className="text-[7px] font-black uppercase tracking-[0.6em] text-muted-foreground/40 mt-1.5">
                Bureaus Edition
              </span>
            </div>

            {/* Utility Row: Theme & Profile */}
            <div className="flex items-center justify-between gap-4 mb-10 bg-muted/30 p-4 rounded-2xl border border-border/40">
              <div className="flex items-center gap-3">
                <ModeToggle />
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Appearance</span>
              </div>
              {isLoggedIn && (
                <button onClick={() => { router.push("/profile"); setIsMenuOpen(false) }} className="flex items-center gap-2 bg-accent/10 px-3 py-1.5 rounded-full border border-accent/20">
                  <UserIcon size={14} className="text-accent" />
                  <span className="text-[10px] font-black uppercase tracking-widest text-accent">Profile</span>
                </button>
              )}
            </div>

            {/* Main Navigation */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="bg-muted/40 p-6 rounded-2xl border border-transparent hover:border-accent/40 flex flex-col gap-2 items-center text-center group">
                <Globe size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span className="text-[11px] font-black uppercase tracking-widest">Home</span>
              </Link>
              <Link href="/news" onClick={() => setIsMenuOpen(false)} className="bg-muted/40 p-6 rounded-2xl border border-transparent hover:border-accent/40 flex flex-col gap-2 items-center text-center group">
                <FileText size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span className="text-[11px] font-black uppercase tracking-widest">News</span>
              </Link>
              <Link href="/articles" onClick={() => setIsMenuOpen(false)} className="bg-muted/40 p-6 rounded-2xl border border-transparent hover:border-accent/40 flex flex-col gap-2 items-center text-center group">
                <FileText size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span className="text-[11px] font-black uppercase tracking-widest">Articles</span>
              </Link>
              <button
                onClick={() => { setIsMenuOpen(false); router.push("/profile"); }}
                className="bg-muted/40 p-6 rounded-2xl border border-transparent hover:border-accent/40 flex flex-col gap-2 items-center text-center group outline-none"
              >
                <UserIcon size={18} className="text-muted-foreground group-hover:text-accent transition-colors" />
                <span className="text-[11px] font-black uppercase tracking-widest">Profile</span>
              </button>
            </div>

            {/* Category Deep Link */}
            <div className="space-y-3 pb-8">
              <h4 className="text-[9px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-4 text-center">Dispatch Sectors</h4>
              <div className="flex flex-wrap justify-center gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/news?category=${cat.name}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="px-4 py-2 bg-background border border-border/50 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:border-accent hover:text-accent transition-all"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Auth Action */}
            <div className="pt-6 border-t border-border/20">
              {isLoggedIn ? (
                <Button
                  variant="ghost"
                  className="w-full rounded-2xl p-7 font-black uppercase tracking-widest text-[10px] text-destructive hover:bg-destructive/5 border border-destructive/10"
                  onClick={handleSignOut}
                >
                  Terminate Session
                </Button>
              ) : (
                <Button
                  className="w-full rounded-2xl p-7 font-black uppercase tracking-widest text-[11px] bg-accent text-white shadow-xl shadow-accent/20"
                  onClick={() => { router.push("/login"); setIsMenuOpen(false); }}
                >
                  Join the NewsBite Network
                </Button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </header >
  )
}

export default Navbar
