"use client"

import { Button } from "@/components/ui/button"
import { api } from "@/lib/api"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { setCookie } from "cookies-next"

export default function LoginPage() {
    const router = useRouter()
    const [loading, setLoading] = useState(false)
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError("")

        try {
            const res = await api.post("/auth/login", { email, password })
            const { token, user } = res.data

            // Set cookie
            setCookie("token", token, { maxAge: 60 * 60 * 24 * 7 }) // 7 days

            window.location.href = "/"
        } catch (err: any) {
            console.error("Login error:", err)
            setError(err.response?.data?.error || "Failed to login")
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex flex-col lg:flex-row bg-neutral-950 text-white">
            {/* Left Side - Hero Section */}
            <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-black via-neutral-900 to-red-900 p-12 flex-col justify-between">
                <div className="flex items-center gap-3">
                    <div className="relative w-16 h-16">
                        <Image src="/newsbitelogo.svg" alt="Newsbite logo" fill className="object-contain" />
                    </div>
                </div>
                <div className="space-y-8">
                    <div className="space-y-4">
                        <span className="text-red-400 text-sm font-medium tracking-widest">FEATURED</span>
                        <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                            Stay informed with breaking news
                        </h2>
                    </div>
                </div>
                <p className="text-gray-500 text-sm">Trusted by readers worldwide</p>
            </div>

            {/* Right Side - Login Section */}
            <div className="w-full lg:w-1/2 flex items-center justify-center px-4 py-12 bg-white text-black">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center">
                        <h1 className="text-3xl font-bold text-gray-900">Welcome back</h1>
                        <p className="text-gray-600">Sign in to access your news feed</p>
                    </div>

                    <form onSubmit={handleLogin} className="space-y-6">
                        {error && <p className="text-red-600 text-sm text-center">{error}</p>}

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Email</label>
                            <Input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full border-gray-300"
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
                                className="w-full border-gray-300"
                                placeholder="••••••••"
                            />
                        </div>

                        <Button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-red-600 hover:bg-red-700 text-white font-medium py-3 rounded-lg flex items-center justify-center"
                        >
                            {loading ? "Signing in..." : "Sign In"}
                        </Button>
                    </form>

                    <div className="text-center text-sm">
                        {"Don't have an account? "}
                        <Link href="/signup" className="text-red-600 font-medium hover:underline">
                            Sign up
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
