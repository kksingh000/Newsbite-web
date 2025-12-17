"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { useAuthContext } from "@/providers/AuthProvider"

export default function LoginPage() {
    const router = useRouter()
    const { login, isLoading } = useAuthContext();
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        try {
            await login({ email, password });
            window.location.href = "/" // Force refresh
        } catch (err: any) {
            console.error("Login error:", err);
            setError(err.message || "Failed to login");
        }
    }

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-background text-foreground">
            {/* Left Side - Hero Section */}
            <div className="hidden lg:flex lg:w-1/2 bg-neutral-950 text-white p-12 flex-col justify-between relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-neutral-900 to-primary/50 opacity-50" />
                <div className="relative z-10 flex items-center gap-3">
                    <div className="relative w-16 h-16">
                        <Image src="/newsbitelogo.svg" alt="Newsbite logo" fill className="object-contain" />
                    </div>
                </div>
                <div className="relative z-10 space-y-8">
                    <div className="space-y-4">
                        <span className="text-primary text-sm font-medium tracking-widest">FEATURED</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                            Stay informed with breaking news
                        </h2>
                    </div>
                </div>
                <p className="relative z-10 text-gray-400 text-sm">Trusted by readers worldwide</p>
            </div>

            {/* Right Side - Login Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-12 bg-background text-foreground">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold">Welcome back</h1>
                        <p className="text-muted-foreground">Sign in to access your news feed</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && <p className="text-destructive text-sm text-center">{error}</p>}

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full bg-input border-border"
                                placeholder="you@example.com"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Password</label>
                            <Input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                className="w-full bg-input border-border"
                                placeholder="••••••••"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={isLoading}
                            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 font-medium py-3 rounded-lg flex items-center justify-center"
                        >
                            {isLoading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className="text-center text-sm">
                        {"Don't have an account? "}
                        <Link href="/signup" className="text-primary font-medium hover:underline">
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
