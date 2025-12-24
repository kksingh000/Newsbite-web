"use client";

import React, { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export const SplashScreen = () => {
    const [isMounted, setIsMounted] = useState(false);

    // Mouse tracking for parallax
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const springConfig = { damping: 30, stiffness: 100 };
    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Subtle parallax transforms
    const logoX = useTransform(springX, [-100, 100], [-15, 15]);
    const logoY = useTransform(springY, [-100, 100], [-15, 15]);
    const blob1X = useTransform(springX, [-100, 100], [-30, 30]);
    const blob1Y = useTransform(springY, [-100, 100], [-30, 30]);
    const blob2X = useTransform(springX, [-100, 100], [30, -30]);
    const blob2Y = useTransform(springY, [-100, 100], [30, -30]);

    useEffect(() => {
        setIsMounted(true);
        const handleMouseMove = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            // Normalize mouse position to [-100, 100]
            const x = (clientX / window.innerWidth - 0.5) * 200;
            const y = (clientY / window.innerHeight - 0.5) * 200;
            mouseX.set(x);
            mouseY.set(y);
        };

        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, [mouseX, mouseY]);

    if (!isMounted) return null;

    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
            transition={{ duration: 1, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background overflow-hidden"
        >
            {/* Interactive Background Decorative Blobs */}
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-40 dark:opacity-20">
                <motion.div
                    style={{ x: blob1X, y: blob1Y }}
                    animate={{
                        scale: [1, 1.2, 1],
                        rotate: [0, 90, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-accent/20 rounded-full blur-[100px]"
                />
                <motion.div
                    style={{ x: blob2X, y: blob2Y }}
                    animate={{
                        scale: [1, 1.3, 1],
                        rotate: [0, -90, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 30, ease: "linear", delay: 2 }}
                    className="absolute -bottom-40 -right-40 w-[700px] h-[700px] bg-primary/20 rounded-full blur-[120px]"
                />
            </div>

            <div className="flex flex-col items-center gap-10 relative z-10">
                {/* Logo Box with Interactive Parallax */}
                <motion.div
                    style={{ x: logoX, y: logoY }}
                    initial={{ scale: 0.5, opacity: 0, rotate: -20 }}
                    animate={{
                        scale: 1,
                        opacity: 1,
                        rotate: 0
                    }}
                    transition={{
                        scale: { type: "spring", stiffness: 100, damping: 20 },
                        opacity: { duration: 0.8 },
                        rotate: { type: "spring", stiffness: 100, damping: 20 }
                    }}
                    className="relative group"
                >
                    <motion.div
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        whileTap={{ scale: 0.95 }}
                        className="w-32 h-32 bg-accent rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_60px_rgba(235,33,46,0.4)] dark:shadow-[0_30px_70px_rgba(235,33,46,0.2)] relative z-10 transition-shadow duration-500 group-hover:shadow-accent/60"
                    >
                        <span className="text-white font-heading font-black text-7xl select-none">N</span>
                    </motion.div>

                    {/* Pulsing Rings */}
                    {[1, 1.5, 2].map((s, i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: s + 0.5, opacity: 0 }}
                            transition={{
                                repeat: Infinity,
                                duration: 3,
                                ease: "easeOut",
                                delay: i * 0.8
                            }}
                            className="absolute inset-0 border border-accent/30 rounded-[2.5rem] -z-0"
                        />
                    ))}
                </motion.div>

                {/* Text Animation */}
                <div className="flex flex-col items-center gap-2">
                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            delay: 0.5,
                            duration: 1,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        className="text-center"
                    >
                        <h1 className="text-6xl md:text-7xl font-heading font-black tracking-tighter text-foreground select-none drop-shadow-sm">
                            NEWS<span className="text-accent underline decoration-accent/20 underline-offset-8">BITE</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, letterSpacing: "0.2em" }}
                        animate={{ opacity: 1, letterSpacing: "0.5em" }}
                        transition={{ delay: 1, duration: 1.5, ease: "easeOut" }}
                        className="flex items-center gap-4 mt-2"
                    >
                        <p className="text-[10px] md:text-xs font-bold uppercase text-muted-foreground whitespace-nowrap select-none opacity-80">
                            The pulse of the nation
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Premium Loading Indicator */}
            <div className="absolute bottom-24 flex flex-col items-center gap-4">
                <div className="w-56 h-[4px] bg-muted/30 rounded-full overflow-hidden backdrop-blur-sm">
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "0%" }}
                        transition={{
                            duration: 2,
                            ease: [0.65, 0, 0.35, 1],
                        }}
                        className="w-full h-full bg-gradient-to-r from-accent/50 via-accent to-accent shadow-[0_0_15px_rgba(235,33,46,0.6)]"
                    />
                </div>
                <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="text-[9px] font-bold tracking-[0.3em] uppercase text-accent/60 select-none"
                >
                    Synchronizing
                </motion.span>
            </div>

            {/* Glassmorphism overlays */}
            <div className="absolute inset-0 pointer-events-none border-[20px] border-white/5 dark:border-black/5 z-20" />
        </motion.div>
    );
};
