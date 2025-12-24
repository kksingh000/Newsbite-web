"use client";

import React from "react";
import { motion } from "framer-motion";

export const SplashScreen = () => {
    return (
        <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.43, 0.13, 0.23, 0.96] }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background"
        >
            <div className="flex flex-col items-center gap-8">
                {/* Logo Box with Floating Animation */}
                <motion.div
                    initial={{ scale: 0.8, opacity: 0, y: 20 }}
                    animate={{
                        scale: 1,
                        opacity: 1,
                        y: [0, -10, 0],
                    }}
                    transition={{
                        scale: { type: "spring", stiffness: 200, damping: 15 },
                        opacity: { duration: 0.5 },
                        y: {
                            repeat: Infinity,
                            duration: 3,
                            ease: "easeInOut"
                        }
                    }}
                    className="relative"
                >
                    <div className="w-28 h-28 bg-accent rounded-[2.5rem] flex items-center justify-center shadow-[0_20px_50px_rgba(235,33,46,0.3)] dark:shadow-[0_20px_50px_rgba(235,33,46,0.15)] relative z-10">
                        <span className="text-white font-heading font-black text-6xl select-none">N</span>
                    </div>
                    {/* Ring animations */}
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                        className="absolute inset-0 border-2 border-accent rounded-[2.5rem] -z-0"
                    />
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1.8, opacity: 0 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "easeOut", delay: 0.5 }}
                        className="absolute inset-0 border border-accent/40 rounded-[2.5rem] -z-0"
                    />
                </motion.div>

                {/* Text Animation */}
                <div className="flex flex-col items-center overflow-hidden">
                    <motion.div
                        initial={{ y: 100, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{
                            delay: 0.3,
                            duration: 0.8,
                            ease: [0.22, 1, 0.36, 1]
                        }}
                        className="flex items-center gap-1"
                    >
                        <h1 className="text-5xl md:text-6xl font-heading font-black tracking-tighter text-foreground">
                            NEWS<span className="text-accent">BITE</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="flex items-center gap-3 mt-4"
                    >
                        <div className="h-[1px] w-8 bg-border" />
                        <p className="text-[10px] font-bold tracking-[0.4em] uppercase text-muted-foreground whitespace-nowrap">
                            Delivering the truth instantly
                        </p>
                        <div className="h-[1px] w-8 bg-border" />
                    </motion.div>
                </div>
            </div>

            {/* Progress/Loading Bar */}
            <div className="absolute bottom-20 w-48 h-[3px] bg-muted rounded-full overflow-hidden">
                <motion.div
                    initial={{ x: "-100%" }}
                    animate={{ x: "0%" }}
                    transition={{
                        duration: 1.5,
                        ease: "easeInOut",
                    }}
                    className="w-full h-full bg-accent shadow-[0_0_10px_rgba(235,33,46,0.5)]"
                />
            </div>

            {/* Background Decorative Blobs */}
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none opacity-50 dark:opacity-30">
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 50, 0],
                        y: [0, 30, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 15, ease: "easeInOut" }}
                    className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, -30, 0],
                        y: [0, -50, 0]
                    }}
                    transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px]"
                />
            </div>
        </motion.div>
    );
};
