"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { useAuthContext } from "@/providers/AuthProvider"
import { motion } from "framer-motion"
import { ArrowLeft, Mail, Lock, AlertCircle, CheckCircle2, UserPlus, Sparkles } from "lucide-react"

export default function SignupPage() {
    const router = useRouter()
    const { register, isLoading } = useAuthContext();
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)

    const handleSignup = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setSuccess(false)

        try {
            await register({ email, password });
            setSuccess(true)
            setTimeout(() => {
                window.location.href = "/" // Force refresh
            }, 1000)
        } catch (err: any) {
            console.error("Signup error:", err);
            setError(err.message || "Failed to create account. Please try again.");
        }
    }

    return (
        <div className="min-h-screen flex bg-background selection:bg-accent selection:text-accent-foreground">
            {/* Left Side - Immersive Hero */}
            <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden bg-neutral-950">
                <Image
                    src="/newsbite-banner-2.jpeg"
                    alt="Join Newsbite"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover opacity-50 mix-blend-overlay hover:scale-110 transition-transform duration-[10s]"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-background via-black/40 to-primary/30" />

                <div className="relative z-10 w-full p-20 flex flex-col justify-between">
                    <Link href="/" className="flex items-center gap-2 group w-fit">
                        <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-2xl">
                            <span className="text-white font-heading font-black text-2xl">N</span>
                        </div>
                        <span className="text-3xl font-heading font-black tracking-tighter text-white">
                            NEWS<span className="text-accent">BITE</span>
                        </span>
                    </Link>

                    <div className="space-y-8">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <span className="px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-full bg-accent text-accent-foreground shadow-lg shadow-accent/20">
                                    New Era of News
                                </span>
                                <div className="flex -space-x-3">
                                    {[1, 2, 3, 4].map((i) => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-muted overflow-hidden">
                                            <Image src={`/avatar-${i}.jpg`} alt="User" width={32} height={32} />
                                        </div>
                                    ))}
                                    <div className="w-8 h-8 rounded-full border-2 border-background bg-accent flex items-center justify-center text-[10px] font-bold text-white">
                                        +2M
                                    </div>
                                </div>
                            </div>
                            <h2 className="text-6xl lg:text-7xl font-heading font-black text-white leading-[1.1] tracking-tighter">
                                Join the <br />
                                <span className="text-accent">Revolution.</span>
                            </h2>
                        </motion.div>
                        <p className="text-xl text-white/70 font-medium max-w-md leading-relaxed">
                            Be the first to know. Get personalized news, real-time alerts, and deep-dive investigations.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-8 max-w-md">
                        <div className="space-y-2">
                            <Sparkles className="text-accent" size={24} />
                            <h4 className="text-white font-bold">Smart AI Feed</h4>
                            <p className="text-sm text-white/50 font-medium">News that matches your interests perfectly.</p>
                        </div>
                        <div className="space-y-2">
                            <CheckCircle2 className="text-accent" size={24} />
                            <h4 className="text-white font-bold">Pure Facts</h4>
                            <p className="text-sm text-white/50 font-medium">Verified sources and unbiased reporting.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Side - Premium Signup Form */}
            <div className="w-full lg:w-2/5 flex flex-col relative">
                <div className="flex-1 flex items-center justify-center p-8 lg:p-20 text-foreground">
                    <div className="w-full max-w-md space-y-12">
                        {/* Mobile Logo */}
                        <div className="lg:hidden flex justify-center mb-12">
                            <Link href="/" className="flex items-center gap-2">
                                <span className="text-2xl font-heading font-black tracking-tighter text-foreground">
                                    NEWS<span className="text-accent">BITE</span>
                                </span>
                            </Link>
                        </div>

                        <div className="space-y-3">
                            <h1 className="text-4xl font-heading font-black tracking-tighter">Get Started</h1>
                            <p className="text-muted-foreground font-medium">Create your account and unlock premium access.</p>
                        </div>

                        <form onSubmit={handleSignup} className="space-y-8">
                            <div className="space-y-6">
                                <div className="space-y-2 group">
                                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground group-focus-within:text-accent transition-colors">
                                        Email Address
                                    </label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                                        <Input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            required
                                            className="h-14 pl-12 rounded-2xl bg-muted/50 border-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
                                            placeholder="you@domain.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 group">
                                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground group-focus-within:text-accent transition-colors">
                                        Choose Password
                                    </label>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                                        <Input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            minLength={6}
                                            className="h-14 pl-12 rounded-2xl bg-muted/50 border-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                    <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider pl-1">Min. 6 characters required</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                {error && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm font-bold flex items-center gap-3"
                                    >
                                        <AlertCircle size={18} />
                                        {error}
                                    </motion.div>
                                )}

                                {success && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="p-4 rounded-xl bg-green-500/10 border border-green-500/20 text-green-600 text-sm font-bold flex items-center gap-3"
                                    >
                                        <CheckCircle2 size={18} />
                                        Account Created! Welcome aboard.
                                    </motion.div>
                                )}

                                <Button
                                    type="submit"
                                    disabled={isLoading || success}
                                    className="group w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs rounded-2xl transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {isLoading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Launching...
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-2">
                                            Create Account
                                            <UserPlus className="group-hover:scale-110 transition-transform" size={16} />
                                        </div>
                                    )}
                                </Button>
                            </div>
                        </form>

                        <div className="text-center pt-4">
                            <p className="text-sm font-medium text-muted-foreground">
                                Already a member?{" "}
                                <Link href="/login" className="text-accent font-black uppercase tracking-widest text-xs ml-2 hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    </div>
                </div>

                <div className="p-8 text-center border-t border-border/10">
                    <button
                        onClick={() => router.push("/")}
                        className="text-xs font-black uppercase tracking-widest text-muted-foreground hover:text-foreground inline-flex items-center gap-2 transition-colors"
                    >
                        <ArrowLeft size={14} />
                        Back to Home
                    </button>
                    <p className="mt-4 text-[10px] text-muted-foreground/60 font-medium">
                        By signing up, you agree to our Terms of Service <br /> and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    )
}
