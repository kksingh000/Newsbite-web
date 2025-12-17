"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { deleteCookie } from "cookies-next"
import { api } from "@/lib/api"

interface Category {
  id: string
  name: string
  slug: string
}

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [profile, setProfile] = useState<any>(null)
  const [categories, setCategories] = useState<Category[]>([])
  const router = useRouter()

  useEffect(() => {
    // Scroll listener
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener("scroll", handleScroll)

    // Fetch Categories
    const fetchCategories = async () => {
      try {
        const { data } = await api.get("/categories")
        // Handle if data is wrapped or direct array
        const items = Array.isArray(data) ? data : (data.data || [])
        const cats = items.map((c: any) => ({ ...c, slug: c.name.toLowerCase() }))
        setCategories(cats.slice(0, 5))
      } catch (err) {
        console.error("Failed to fetch categories")
      }
    }
    fetchCategories()

    // Check Auth
    const checkAuth = async () => {
      try {
        const { data } = await api.get("/auth/profile")
        setProfile(data)
        setIsAuthenticated(true)
      } catch (err) {
        setIsAuthenticated(false)
        setProfile(null)
      }
    }
    checkAuth()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSignOut = async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Logout failed:', error)
    } finally {
      deleteCookie("token")
      setIsAuthenticated(false)
      setProfile(null)
      router.refresh()
      router.push("/login")
    }
  }

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b ${isScrolled ? "bg-background/95 backdrop-blur-sm shadow-sm" : "bg-background border-border/20"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-18">
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl font-bold text-red-600">Newsbite</span>
          </Link>

          {/* Desktop Categories */}
          <div className="hidden lg:flex items-center gap-1">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/news?category=${cat.name}`} className="px-3 py-2 text-sm font-medium hover:bg-accent rounded-md">
                {cat.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-3">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center gap-2">
                    <Avatar className="h-7 w-7">
                      <AvatarImage src={profile?.avatar_url} />
                      <AvatarFallback>{profile?.display_name?.[0] || "U"}</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium">{profile?.display_name || profile?.email}</span>
                    <ChevronDown className="h-4 w-4 opacity-50" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => router.push("/profile")}>Profile</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-red-500">Sign out</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button onClick={() => router.push("/login")}>Sign In</Button>
            )}
          </div>

          {/* Mobile Menu Button (Simplified) */}
          <div className="lg:hidden">
            <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
