'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Home, Search, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
    return (
        <div className="min-h-screen   bg-zinc-950 flex flex-col items-center p-6 selection:bg-accent selection:text-accent-foreground overflow-hidden relative">
            {/* Background elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/40 via-transparent to-transparent blur-3xl animate-pulse" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="relative z-10 text-center flex-grow flex flex-col justify-center"
            >
                <div className="relative inline-block mb-8">
                    <h1 className="text-[10rem] md:text-[18rem] font-heading font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-800 opacity-20 select-none">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="space-y-4">
                            <motion.div
                                animate={{ rotate: [0, 10, -10, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            >
                                <Compass size={80} className="text-accent mx-auto" />
                            </motion.div>
                        </div>
                    </div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="space-y-6 max-w-lg mx-auto"
                >
                    <h2 className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-foreground">
                        Lost in the <span className="text-accent">Data Stream</span>
                    </h2>
                    <p className="text-lg font-medium text-muted-foreground leading-relaxed">
                        The headlines you're looking for have vanished or the link is broken. Let's get you back to the latest updates.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Button
                            asChild
                            className="h-14 px-8 rounded-2xl bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-widest text-[10px] gap-3 shadow-xl w-full sm:w-auto transition-all active:scale-95"
                        >
                            <Link href="/">
                                <Home size={16} />
                                Back to Base
                            </Link>
                        </Button>
                        <Button
                            asChild
                            variant="outline"
                            className="h-14 px-8 rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 font-black uppercase tracking-widest text-[10px] gap-3 w-full sm:w-auto text-white transition-all active:scale-95"
                        >
                            <Link href="/news">
                                <Compass size={16} />
                                Explore Stories
                            </Link>
                        </Button>
                    </div>
                </motion.div>
            </motion.div>

            {/* Bottom links */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-auto pb-8 text-center z-10"
            >
                <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto mb-6" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
                    &copy; {new Date().getFullYear()} NEWSBITE DIGITAL NETWORK
                </p>
            </motion.div>
        </div>
    );
}
