"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X, Bell, User as UserIcon, Shield, Search, Globe, TrendingUp } from "lucide-react"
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

  /* --- STATE FOR TICKER --- */
  const [tickerItems, setTickerItems] = useState<{ id: string, title: string, category: string }[]>([])

  /* --- FETCH TICKER ASSETS --- */
  useEffect(() => {
    // We import articlesService dynamically or rely on global scope if imported
    // Since it's a client component, better to use an async internal function or import from services
    const fetchTicker = async () => {
      // Dynamic import to avoid hydration mismatches if service uses non-client features incorrectly,
      // though typically safe.
      const { articlesService } = await import("@/services/articles.service");
      const headlines = await articlesService.getTopHeadlines();
      if (headlines.length > 0) {
        setTickerItems(headlines);
      }
    };
    fetchTicker();
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-[100] font-sans">
      {/* --- TOP BAR: THE TICKER --- */}
      <div className="bg-zinc-950 text-white py-1.5 overflow-hidden border-b border-white/5 hidden md:block select-none">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 w-3/4">
            <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse shrink-0" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent whitespace-nowrap shrink-0">Live Updates</span>
            <div className="h-3 w-px bg-white/10 mx-2 shrink-0" />
            <div className="flex-1 overflow-hidden relative">
              <motion.div
                animate={{ x: ["100%", "-100%"] }}
                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                className="flex gap-8 whitespace-nowrap absolute"
              >
                {tickerItems.length > 0 ? tickerItems.map((item) => (
                  <Link key={item.id} href={`/news/${item.id}`} className="flex items-center gap-2 hover:text-accent transition-colors">
                    <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">• {item.category}:</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest">{item.title}</span>
                  </Link>
                )) : (
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">CONNECTING TO GLOBAL NEWSWIRE...</span>
                )}
                {/* Duplicate for seamless loop if needed, though basic linear is fine for now */}
              </motion.div>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white transition-colors cursor-pointer">
              <Globe size={12} />
              <span>International Edition</span>
            </div>
            <div className="flex items-center gap-2 text-[10px] font-bold text-zinc-500 hover:text-white transition-colors cursor-pointer">
              <TrendingUp size={12} />
              <span>Trending Now</span>
            </div>
          </div>
        </div>
      </div>

      {/* --- MAIN NAVIGATION --- */}
      <nav className={`transition-all duration-500 border-b ${isScrolled
        ? "bg-background/80 backdrop-blur-2xl py-2 shadow-2xl border-white/5"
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
              {categories.slice(0, 3).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/news?category=${cat.name}`}
                  className="px-4 py-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground hover:text-accent transition-all relative group"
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
              <div className="w-9 h-9 bg-accent rounded-xl flex items-center justify-center shadow-lg shadow-accent/20 group-hover:rotate-[15deg] transition-all duration-500">
                <span className="text-white font-heading font-black text-xl">N</span>
              </div>
              <span className="text-3xl font-heading font-black tracking-tighter text-foreground">
                NEWS<span className="text-accent underline decoration-accent/20 decoration-4 underline-offset-4">BITE</span>
              </span>
            </motion.div>
            <span className="hidden md:block text-[8px] font-black uppercase tracking-[0.5em] text-muted-foreground mt-1 opacity-60 group-hover:opacity-100 transition-opacity">
              Global News Feed
            </span>
          </Link>

          {/* Right: Actions & Desktop Categories (Right Part) */}
          <div className="flex items-center justify-end gap-3 lg:flex-1">
            <div className="hidden lg:flex items-center gap-1 mr-4 border-r border-border/50 pr-4">
              {categories.slice(3, 5).map((cat) => (
                <Link
                  key={cat.id}
                  href={`/news?category=${cat.name}`}
                  className="px-4 py-2 text-[11px] font-black uppercase tracking-widest text-muted-foreground hover:text-accent transition-all relative group"
                >
                  {cat.name}
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                </Link>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <NotificationPopover />
              <ModeToggle />

              {isLoggedIn ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="relative p-1 rounded-full hover:ring-2 ring-accent/20 transition-all ml-2 outline-none">
                      <Avatar className="h-9 w-9 border border-border shadow-sm">
                        <AvatarImage src={getImageUrl(user?.avatar_url)} className="object-cover" />
                        <AvatarFallback className="bg-accent/10 text-accent font-black text-[10px]">
                          {(user?.display_name || user?.name || user?.email)?.[0]?.toUpperCase() || "U"}
                        </AvatarFallback>
                      </Avatar>
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-64 mt-4 p-3 rounded-2xl glass-card border-white/10">
                    <div className="px-3 py-3 mb-2 flex items-center gap-3 bg-muted/40 rounded-xl">
                      <Avatar className="h-10 w-10 border border-border">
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
                      <DropdownMenuItem onClick={() => router.push("/admin")} className="rounded-xl py-2.5 font-black text-[10px] text-accent uppercase tracking-widest cursor-pointer bg-accent/5 mt-1">
                        <Shield className="mr-2 h-4 w-4" /> Dashboard
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuSeparator className="my-2 opacity-50" />
                    <DropdownMenuItem onClick={handleSignOut} className="rounded-xl py-2.5 text-xs font-bold text-destructive focus:bg-destructive/10 cursor-pointer">
                      Logout
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => router.push("/login")}
                  className="bg-accent text-white hover:bg-accent/90 rounded-full px-6 py-5 font-black text-[10px] uppercase tracking-[0.2em] shadow-xl shadow-accent/20 transition-all hover:scale-105 active:scale-95 h-auto ml-2 hidden sm:flex"
                >
                  Join NewsBite
                </Button>
              )}
            </div>
          </div>
        </div>
      </nav>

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
