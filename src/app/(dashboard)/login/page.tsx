"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Input } from "@/components/ui/input"
import { useAuthContext } from "@/providers/AuthProvider"
import { motion } from "framer-motion"
import { ArrowLeft, Mail, Lock, AlertCircle, CheckCircle2 } from "lucide-react"
import { useGoogleLogin } from '@react-oauth/google';

export default function LoginPage() {
    const router = useRouter()
    const { login, googleLogin, isLoading } = useAuthContext();
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [success, setSuccess] = useState(false)

    const handleGoogleSignIn = useGoogleLogin({
        onSuccess: async (tokenResponse) => {
            try {
                await googleLogin(tokenResponse.access_token);
                setSuccess(true);
                setTimeout(() => {
                    window.location.href = "/"
                }, 1000)
            } catch (err: any) {
                console.error("Google login error:", err);
                setError(err.message || "Google authentication failed");
            }
        },
        onError: () => {
            setError("Google login failed");
        },
        onNonOAuthError: (nonOAuthError) => {
            console.warn("Non-OAuth Error (Popup check):", nonOAuthError);
            setError("Login popup closed or blocked. Please try again.");
        },
        flow: 'implicit', // Explicitly state flow
    });

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError("")
        setSuccess(false)

        try {
            await login({ email, password });
            setSuccess(true)
            setTimeout(() => {
                window.location.href = "/" // Force refresh
            }, 1000)
        } catch (err: any) {
            console.error("Login error:", err);
            setError(err.message || "Invalid credentials. Please try again.");
        }
    }

    return (
        <div className="min-h-screen flex bg-background selection:bg-accent selection:text-accent-foreground">
            {/* Left Side - Immersive Hero */}
            <div className="hidden lg:flex lg:w-3/5 relative overflow-hidden bg-neutral-950">
                <Image
                    src="/newsbite-banner.jpeg"
                    alt="Latest News"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                    className="object-cover opacity-40 mix-blend-luminosity grayscale hover:grayscale-0 transition-all duration-1000 scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-background via-transparent to-primary/20" />

                <div className="relative z-10 w-full p-20 flex flex-col justify-between">
                    <Link href="/" className="flex items-center gap-2 group w-fit">
                        <div className="w-12 h-12 bg-accent rounded-2xl flex items-center justify-center transform group-hover:rotate-12 transition-transform shadow-2xl">
                            <span className="text-white font-heading font-black text-2xl">N</span>
                        </div>
                        <span className="text-3xl font-heading font-black tracking-tighter text-white">
                            NEWS<span className="text-accent">BITE</span>
                        </span>
                    </Link>

                    <div className="space-y-6">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                        >
                            <span className="px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-full bg-accent/20 text-accent border border-accent/30 backdrop-blur-md">
                                Exclusive Access
                            </span>
                            <h2 className="text-6xl lg:text-8xl font-heading font-black text-white leading-[1.1] tracking-tighter mt-6">
                                The Truth <br />
                                <span className="text-accent">Unfiltered.</span>
                            </h2>
                        </motion.div>
                        <p className="text-xl text-white/60 font-medium max-w-md leading-relaxed">
                            Join over 2 million readers accessing premium journalism and deep insights every single day.
                        </p>
                    </div>

                    <div className="flex items-center gap-6 text-white/40 font-bold text-sm tracking-widest uppercase">
                        <span>Trusted Globally</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span>Award Winning</span>
                        <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span>Verified Stories</span>
                    </div>
                </div>
            </div>

            {/* Right Side - Premium Login Form */}
            <div className="w-full lg:w-2/5 flex flex-col relative">
                <div className="flex-1 flex items-center justify-center p-8 lg:p-20">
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
                            <h1 className="text-4xl font-heading font-black tracking-tighter">Welcome back</h1>
                            <p className="text-muted-foreground font-medium">Continue your journey through the latest headlines.</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-8">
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
                                            placeholder="name@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 group">
                                    <div className="flex justify-between items-center">
                                        <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground group-focus-within:text-accent transition-colors">
                                            Account Password
                                        </label>
                                        <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-accent hover:text-accent/80 transition-colors">
                                            Forgot?
                                        </Link>
                                    </div>
                                    <div className="relative">
                                        <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                                        <Input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="h-14 pl-12 rounded-2xl bg-muted/50 border-none focus:ring-2 focus:ring-accent/50 transition-all font-medium"
                                            placeholder="••••••••"
                                        />
                                    </div>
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
                                        Success! Redirecting you...
                                    </motion.div>
                                )}

                                <Button
                                    type="submit"
                                    disabled={isLoading || success}
                                    className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs rounded-2xl transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
                                >
                                    {isLoading ? (
                                        <div className="flex items-center gap-2">
                                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            Verifying...
                                        </div>
                                    ) : "Sign Into Account"}
                                </Button>

                                <div className="relative py-2">
                                    <div className="absolute inset-0 flex items-center">
                                        <span className="w-full border-t border-border/40" />
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-background px-2 text-muted-foreground font-black tracking-widest text-[10px]">
                                            Or continue with
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => handleGoogleSignIn()}
                                    disabled={isLoading}
                                    className="w-full h-14 bg-card border border-border text-foreground hover:bg-accent/5 hover:text-accent hover:border-accent font-black uppercase tracking-widest text-xs rounded-2xl transition-all flex items-center justify-center gap-3 group"
                                >
                                    <Image
                                        src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg"
                                        alt="Google"
                                        width={20}
                                        height={20}
                                        className="grayscale group-hover:grayscale-0 transition-all opacity-70 group-hover:opacity-100"
                                    />
                                    Google
                                </button>
                            </div>
                        </form>

                        <div className="text-center pt-4">
                            <p className="text-sm font-medium text-muted-foreground">
                                No account yet?{" "}
                                <Link href="/signup" className="text-accent font-black uppercase tracking-widest text-xs ml-2 hover:underline">
                                    Create Account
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
                </div>
            </div>
        </div>
    )
}
