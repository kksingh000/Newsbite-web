"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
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

interface NavbarProps {
  categories: Category[];
}

const Navbar: React.FC<NavbarProps> = ({ categories }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const { user, isLoggedIn, logout } = useAuthContext();
  const router = useRouter()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSignOut = async () => {
    await logout();
    router.refresh();
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md shadow-md py-2" : "bg-transparent py-4"
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-accent rounded-xl flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-accent/20">
              <span className="text-white font-heading font-black text-xl">N</span>
            </div>
            <span className="text-2xl font-heading font-black tracking-tighter text-foreground group-hover:text-accent transition-colors">
              NEWS<span className="text-accent">BITE</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 bg-muted/50 p-1 rounded-full backdrop-blur-sm">
            <Link
              href="/"
              className="px-4 py-2 text-sm font-semibold rounded-full hover:bg-background hover:shadow-sm transition-all"
            >
              Home
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/news?category=${cat.name}`}
                className="px-4 py-2 text-sm font-semibold rounded-full hover:bg-background hover:shadow-sm transition-all text-muted-foreground hover:text-foreground"
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Actions Section */}
          <div className="hidden lg:flex items-center gap-4">
            <ModeToggle />
            <NotificationPopover />
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="relative h-10 w-10 rounded-full p-0 overflow-hidden border-2 border-transparent hover:border-accent/30 transition-all">
                    <Avatar className="h-full w-full">
                      <AvatarImage src={getImageUrl(user?.avatar_url)} />
                      <AvatarFallback className="bg-accent/10 text-accent font-bold">
                        {user?.name?.[0] || user?.email?.[0] || "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 mt-2 p-2">
                  <div className="px-2 py-2 mb-2">
                    <p className="text-sm font-bold truncate">{user?.name || 'User'}</p>
                    <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => router.push("/profile")} className="rounded-lg">
                    My Profile
                  </DropdownMenuItem>
                  {user?.role === 'ADMIN' && (
                    <DropdownMenuItem onClick={() => router.push("/admin")} className="rounded-lg font-bold text-accent">
                      Admin Panel
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive font-semibold rounded-lg focus:bg-destructive focus:text-destructive-foreground">
                    Sign out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                onClick={() => router.push("/login")}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-6 font-bold shadow-lg shadow-primary/20 transition-all hover:scale-105"
              >
                Join Now
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <NotificationPopover />
            <ModeToggle />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="rounded-xl bg-muted/50"
            >
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer Overlay */}
      <div
        className={`fixed inset-0 top-[72px] bg-background/80 backdrop-blur-xl z-40 lg:hidden transition-all duration-500 ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full pointer-events-none"
          }`}
      >
        <div className="p-6 space-y-4">
          <Link
            href="/"
            onClick={() => setIsMenuOpen(false)}
            className="block px-4 py-3 text-lg font-bold rounded-2xl bg-muted"
          >
            Home
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/news?category=${cat.name}`}
              onClick={() => setIsMenuOpen(false)}
              className="block px-4 py-3 text-lg font-semibold rounded-2xl hover:bg-muted"
            >
              {cat.name}
            </Link>
          ))}
          <div className="pt-6 border-t border-border/50">
            {isLoggedIn ? (
              <div className="space-y-3">
                <Button
                  variant="outline"
                  className="w-full text-left justify-start rounded-2xl p-6"
                  onClick={() => { router.push("/profile"); setIsMenuOpen(false); }}
                >
                  My Profile
                </Button>
                <Button
                  variant="destructive"
                  className="w-full rounded-2xl p-6"
                  onClick={handleSignOut}
                >
                  Sign Out
                </Button>
              </div>
            ) : (
              <Button
                className="w-full rounded-2xl p-6"
                onClick={() => { router.push("/login"); setIsMenuOpen(false); }}
              >
                Sign In
              </Button>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
