'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Radio, RefreshCcw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const MaintenancePage = ({ onRetry, message }: { onRetry: () => void, message?: string }) => {
    return (
        <div className="min-h-screen bg-zinc-950 flex flex-col items-center p-6 selection:bg-accent selection:text-accent-foreground overflow-hidden relative">
            {/* Background Layers */}
            <div className="absolute inset-0 z-0">
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}
                />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/30 via-transparent to-transparent blur-3xl" />
                </div>
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative z-10 w-full max-w-2xl text-center space-y-12 flex-grow flex flex-col justify-center"
            >
                {/* Visual Header */}
                <div className="relative inline-block">
                    <motion.div
                        animate={{
                            scale: [1, 1.05, 1],
                            opacity: [0.5, 1, 0.5]
                        }}
                        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                        className="absolute -inset-8 bg-accent/20 rounded-full blur-3xl"
                    />
                    <div className="relative bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-[2.5rem] shadow-2xl">
                        <div className="relative">
                            <Radio size={64} className="text-accent mx-auto animate-pulse" />
                            <motion.div
                                animate={{ scale: [1, 1.5, 1], opacity: [0, 0.5, 0] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                                className="absolute inset-0 border-2 border-accent rounded-full"
                            />
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-white uppercase italic">
                            Signal <span className="text-accent">Lost</span>
                        </h1>
                        <p className="mt-4 text-zinc-400 font-medium max-w-md mx-auto leading-relaxed">
                            {message || "We've lost connection to the primary news array. Our engineers are currently recalibrating the data stream."}
                        </p>
                    </motion.div>

                    {/* Status Monitor */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="bg-white/[0.02] border border-white/5 rounded-3xl p-6 backdrop-blur-sm flex flex-col items-center gap-4"
                    >
                        <div className="flex items-center gap-3 text-[10px] font-black tracking-[0.3em] uppercase">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                            <span className="text-red-500">Service Outage Detected</span>
                        </div>
                        <p className="text-xs text-zinc-500 font-mono">
                            STATUS: 503 SERVICE_UNAVAILABLE | API_CONNECTION_FAILED
                        </p>
                    </motion.div>
                </div>

                {/* Actions */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Button
                        onClick={onRetry}
                        className="h-14 px-8 rounded-2xl bg-white text-black hover:bg-zinc-200 font-black uppercase tracking-widest text-xs gap-3 w-full sm:w-auto transition-all active:scale-95"
                    >
                        <RefreshCcw size={16} />
                        Reconnect
                    </Button>
                    <Button
                        variant="outline"
                        onClick={() => window.location.href = '/'}
                        className="h-14 px-8 rounded-2xl bg-white/5 border-white/10 hover:bg-white/10 font-black uppercase tracking-widest text-xs gap-3 w-full sm:w-auto text-white transition-all active:scale-95"
                    >
                        <Home size={16} />
                        Home
                    </Button>
                </motion.div>
            </motion.div>

            {/* Footer */}
            <div className="mt-auto pb-8 flex flex-col items-center gap-4 z-10">
                <div className="w-32 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent mx-auto mb-6" />
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-zinc-600">
                    NEWSBITE BROADCAST NETWORK
                </p>
            </div>
        </div>
    );
};
