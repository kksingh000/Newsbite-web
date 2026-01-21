'use client';

import { useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { motion } from 'framer-motion';
import { AlertCircle, RotateCw, Home, ServerCrash } from 'lucide-react';
import Link from 'next/link';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {

    useEffect(() => {
        console.error('Captured Runtime Error:', error);
    }, [error]);

    return (
        <div className="min-h-screen bg-background  flex flex-col items-center justify-center p-6 selection:bg-accent selection:text-accent-foreground overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-10 pointer-events-none">
                <div className="absolute  inset-0   bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-destructive/40 via-transparent to-transparent blur-3xl" />
            </div>

            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 text-center max-w-xl"
            >
                <div className="w-24 h-24 rounded-[2rem]  bg-destructive/10 flex items-center justify-center text-destructive mx-auto mb-10 shadow-2xl shadow-destructive/20 border border-destructive/20">
                    <ServerCrash size={40} />
                </div>

                <div className="space-y-4 mb-12">
                    <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-foreground">
                        Broadcast <span className="text-destructive">Interrupted</span>
                    </h2>
                    <p className="text-lg font-medium text-muted-foreground leading-relaxed">
                        We've encountered a system glitch while processing this request. The digital gears are jammed, but we're ready to reboot.
                    </p>
                    {error.digest && (
                        <div className="inline-block px-3 py-1 rounded-full bg-muted text-[10px] font-black uppercase tracking-widest text-muted-foreground border border-border">
                            Reference: {error.digest}
                        </div>
                    )}
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Button
                        onClick={() => reset()}
                        className="h-14 px-10  rounded-2xl bg-primary text-primary-foreground hover:bg-primary/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-primary/20 w-full sm:w-auto"
                    >
                        <RotateCw size={16} />
                        Attempt Recovery
                    </Button>
                    <Button
                        asChild
                        variant="outline"
                        className="h-14 px-10 rounded-2xl bg-muted/50 border-border hover:bg-muted font-black uppercase tracking-widest text-xs gap-3 w-full sm:w-auto text-foreground"
                    >
                        <Link href="/">
                            <Home size={16} />
                            Exit to Home
                        </Link>
                    </Button>
                </div>
            </motion.div>

            {/* Support info */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="absolute bottom-12  text-center"
            >
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground bg-muted/50 px-4 py-2 rounded-full border border-border/50">
                    <AlertCircle size={14} className="text-destructive" />
                    <span>Technical Support: support@newsbite.com</span>
                </div>
            </motion.div>
        </div>
    );
}
