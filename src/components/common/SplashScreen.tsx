"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";

export const SplashScreen = () => {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) return null;

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{
                opacity: 0,
                transition: { duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-zinc-950 overflow-hidden"
        >
            {/* --- BACKGROUND LAYER: GRID & DATA --- */}
            <div className="absolute inset-0 z-0">
                {/* Subtle Information Grid */}
                <div
                    className="absolute inset-0 opacity-[0.03]"
                    style={{
                        backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}
                />

                {/* Moving Scanline Pulse */}
                <motion.div
                    animate={{ y: ['-100%', '200%'] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-x-0 h-40 bg-gradient-to-b from-transparent via-accent/10 to-transparent z-10 pointer-events-none"
                />

                {/* Subtle Product Connection: Headline Stream */}
                <div className="absolute inset-0 overflow-hidden opacity-[0.02] flex flex-col justify-around pointer-events-none">
                    {[1, 2, 3].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ x: i % 2 === 0 ? '100%' : '-100%' }}
                            animate={{ x: i % 2 === 0 ? '-100%' : '100%' }}
                            transition={{ duration: 25 + (i * 5), repeat: Infinity, ease: "linear" }}
                            className="text-4xl md:text-6xl font-black whitespace-nowrap text-white uppercase tracking-tighter"
                        >
                            VERIFIED NEWS • DEEP INVESTIGATIONS • GLOBAL INSIGHTS • REAL TIME ALERTS •
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* --- LOGO LAYER: THE HEARTBEAT --- */}
            <div className="relative z-20 flex flex-col items-center">
                <div className="relative mb-10">
                    {/* Synchronized Pulse Waves */}
                    {[0.6, 1.2, 1.8].map((delay, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 2.8, opacity: 0 }}
                            transition={{
                                repeat: Infinity,
                                duration: 2.4,
                                ease: "easeOut",
                                delay
                            }}
                            className="absolute inset-0 border border-accent/30 rounded-[2.5rem]"
                        />
                    ))}

                    {/* Logo Body */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        transition={{
                            type: "spring",
                            stiffness: 150,
                            damping: 15,
                            duration: 0.8
                        }}
                        className="w-24 h-24 md:w-28 md:h-28 bg-gradient-to-br from-accent to-red-700 rounded-[2rem] flex items-center justify-center shadow-[0_20px_50px_rgba(235,33,46,0.3)] relative group ring-1 ring-white/10"
                    >
                        <span className="text-white font-heading font-black text-6xl md:text-7xl select-none drop-shadow-2xl">N</span>

                        {/* Internal Logo Glow */}
                        <div className="absolute inset-0 bg-white/10 rounded-[2rem] animate-pulse" />
                    </motion.div>
                </div>

                {/* --- BRANDING LAYER --- */}
                <div className="flex flex-col items-center text-center space-y-4">
                    <motion.div
                        initial={{ opacity: 0, filter: "blur(10px)" }}
                        animate={{ opacity: 1, filter: "blur(0px)" }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        <h1 className="text-4xl md:text-6xl font-heading font-black tracking-tighter text-white select-none">
                            NEWS<span className="text-accent inline-block">BITE</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ scaleX: 0, opacity: 0 }}
                        animate={{ scaleX: 1, opacity: 1 }}
                        transition={{ delay: 0.6, duration: 1, ease: "circOut" }}
                        className="flex items-center gap-4"
                    >
                        <div className="h-[1px] w-8 md:w-12 bg-gradient-to-r from-transparent to-accent" />
                        <span className="text-[9px] md:text-[11px] font-black uppercase tracking-[0.6em] text-zinc-400 whitespace-nowrap">
                            Global Intelligence Stream
                        </span>
                        <div className="h-[1px] w-8 md:w-12 bg-gradient-to-l from-transparent to-accent" />
                    </motion.div>
                </div>
            </div>

            {/* --- LOADING LAYER: MINIMAL & PRO --- */}
            <div className="absolute bottom-20 z-20 flex flex-col items-center gap-4">
                <div className="w-40 md:w-56 h-[1.5px] bg-white/[0.05] rounded-full overflow-hidden relative">
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "100%" }}
                        transition={{
                            duration: 1.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-accent to-transparent"
                    />
                </div>
                <motion.span
                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-[8px] font-black uppercase tracking-[0.4em] text-zinc-500 font-mono"
                >
                    SYNCHRONIZING NEXUS CORE
                </motion.span>
            </div>


            {/* Viewport Vignette for depth */}
            <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.8)] z-30" />
        </motion.div>
    );
};
