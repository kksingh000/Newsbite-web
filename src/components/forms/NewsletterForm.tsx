"use client"

import { useState } from "react"
import type React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Send, CheckCircle2, Sparkles } from "lucide-react"

interface NewsletterFormProps {
    variant?: 'default' | 'footer'
}

export const NewsletterForm = ({ variant = 'default' }: NewsletterFormProps) => {
    const [email, setEmail] = useState("")
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [isLoading, setIsLoading] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (email) {
            setIsLoading(true)
            setTimeout(() => {
                console.log("Subscribing email:", email)
                setIsSubmitted(true)
                setIsLoading(false)
                setTimeout(() => setIsSubmitted(false), 4000)
                setEmail("")
            }, 1000)
        }
    }

    if (variant === 'footer') {
        return (
            <div className="w-full relative overflow-hidden rounded-[2rem] bg-card/50 backdrop-blur-xl border border-border/50 p-8 shadow-2xl shadow-accent/5">
                <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-primary/5 to-transparent pointer-events-none" />
                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                    <Sparkles size={40} className="text-accent" />
                </div>
                <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-accent">Pulse Updates</span>
                    </div>

                    <h3 className="text-xl font-heading font-black mb-3 tracking-tighter text-foreground leading-tight">
                        Stay ahead of the <span className="text-accent">cultural curve.</span>
                    </h3>

                    <p className="text-xs text-muted-foreground font-medium mb-6 leading-relaxed max-w-xs">
                        Verified intelligence delivered weekly.
                    </p>

                    <form onSubmit={handleSubmit} className="relative flex flex-col gap-3">
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="EMAIL ADDRESS"
                            className="w-full bg-background/50 border border-border/50 rounded-xl px-4 py-3 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20 transition-all font-bold uppercase tracking-wide"
                            required
                        />
                        <button
                            type="submit"
                            disabled={isLoading || isSubmitted}
                            className="bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 w-full py-3 rounded-xl flex items-center justify-center transition-all shadow-lg shadow-accent/20 text-[10px] font-black uppercase tracking-widest gap-2 active:scale-95"
                        >
                            {isLoading ? (
                                <div className="w-3 h-3 border-2 border-white border-t-transparent animate-spin rounded-full" />
                            ) : isSubmitted ? (
                                <>
                                    <span>Joined</span>
                                    <CheckCircle2 size={14} />
                                </>
                            ) : (
                                <>
                                    <span>Subscribe</span>
                                    <Send size={12} />
                                </>
                            )}
                        </button>
                    </form>
                </div>
            </div>
        )
    }

    return (
        <div className="relative mb-24 max-w-4xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/5 via-primary/5 to-accent/5 blur-3xl rounded-[3rem] -z-10" />

            <div className="bg-card/50 backdrop-blur-xl border border-border/50 rounded-[3rem] p-8 md:p-12 shadow-2xl shadow-accent/5 overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                    <Sparkles size={120} className="text-accent" />
                </div>

                <div className="max-w-2xl">
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-1 bg-accent rounded-full" />
                        <span className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Pulse Updates</span>
                    </div>

                    <h3 className="text-4xl md:text-5xl font-heading font-black mb-4 tracking-tighter text-foreground leading-tight">
                        Stay ahead of the <span className="text-accent">cultural curve.</span>
                    </h3>

                    <p className="text-muted-foreground mb-10 text-lg font-medium leading-relaxed">
                        Get the latest trending stories, investigative deep-dives, and verified moments delivered to your inbox weekly.
                    </p>

                    <form onSubmit={handleSubmit} className="relative group">
                        <div className="flex flex-col sm:flex-row gap-4">
                            <div className="relative flex-1">
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter your email address"
                                    className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/20 focus:border-accent transition-all duration-300 font-bold"
                                    required
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading || isSubmitted}
                                className="bg-accent text-accent-foreground hover:bg-accent/90 disabled:opacity-50 font-black uppercase tracking-widest text-xs px-10 py-4 rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-xl shadow-accent/20 active:scale-95"
                            >
                                {isLoading ? (
                                    <div className="w-4 h-4 border-2 border-background border-t-transparent animate-spin rounded-full" />
                                ) : isSubmitted ? (
                                    <CheckCircle2 size={18} />
                                ) : (
                                    <>
                                        Subscribe
                                        <Send size={16} />
                                    </>
                                )}
                            </button>
                        </div>

                        <AnimatePresence>
                            {isSubmitted && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute -bottom-8 left-0 text-accent font-black uppercase tracking-widest text-[10px] flex items-center gap-2"
                                >
                                    <CheckCircle2 size={12} />
                                    Synchronization complete. Welcome aboard.
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </form>
                </div>
            </div>
        </div>
    )
}
