"use client"

import { useEffect } from "react"
import { AlertCircle, RotateCcw, Home } from "lucide-react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function AdminError({
    error,
    reset,
}: {
    error: Error & { digest?: string }
    reset: () => void
}) {
    useEffect(() => {
        console.error("Admin Domain Error:", error)
    }, [error])

    return (
        <div className="flex h-[calc(100vh-120px)] flex-col items-center justify-center p-6 bg-background selection:bg-accent selection:text-accent-foreground">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-md w-full text-center space-y-8"
            >
                <div className="relative inline-block">
                    <div className="absolute inset-0 bg-destructive/20 blur-2xl rounded-full" />
                    <div className="relative w-20 h-20 bg-destructive/10 rounded-3xl flex items-center justify-center mx-auto border border-destructive/20">
                        <AlertCircle className="text-destructive w-10 h-10" />
                    </div>
                </div>

                <div className="space-y-2">
                    <h2 className="text-3xl font-heading font-black tracking-tighter text-foreground uppercase">Terminal Violation</h2>
                    <p className="text-muted-foreground font-medium">
                        The administrative interface encountered a critical synchronization failure. Our intelligence node has logged this event.
                    </p>
                    <div className="mt-4 p-4 rounded-xl bg-muted/50 border border-border/50 text-left overflow-auto max-h-32">
                        <p className="text-[10px] font-mono font-bold text-muted-foreground uppercase tracking-widest mb-1">Error Digest</p>
                        <p className="text-xs font-mono text-destructive break-all">{error.message || "Unknown cryptographic failure"}</p>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                    <Button
                        onClick={() => reset()}
                        className="flex-1 h-14 bg-destructive text-white hover:bg-destructive/90 rounded-2xl font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-destructive/20 transition-all hover:scale-105 active:scale-95"
                    >
                        <RotateCcw size={16} />
                        Reset Interface
                    </Button>
                    <Button
                        variant="ghost"
                        onClick={() => window.location.href = "/"}
                        className="flex-1 h-14 rounded-2xl font-black uppercase tracking-widest text-xs gap-3 border border-border/50 hover:bg-muted transition-all"
                    >
                        <Home size={16} />
                        Exit Portal
                    </Button>
                </div>

                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/40">
                    NewsBite Administration System v2.0
                </p>
            </motion.div>
        </div>
    )
}
