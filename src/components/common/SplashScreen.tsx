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
                scale: 1.05,
                transition: { duration: 0.5, ease: "easeInOut" }
            }}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-background overflow-hidden"
        >
            {/* Background Decorative Blobs */}
            <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.1, 0.15, 0.1]
                    }}
                    transition={{ repeat: Infinity, duration: 10, ease: "easeInOut" }}
                    className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px]"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.05, 0.1, 0.05]
                    }}
                    transition={{ repeat: Infinity, duration: 12, ease: "easeInOut", delay: 1 }}
                    className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-muted/30 rounded-full blur-[140px]"
                />
            </div>

            <div className="flex flex-col items-center relative z-10">
                {/* Logo Box */}
                <div className="relative mb-8">
                    {/* Pulsing Rings */}
                    {[1, 2].map((i) => (
                        <motion.div
                            key={i}
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 2.2, opacity: 0 }}
                            transition={{
                                repeat: Infinity,
                                duration: 1.5,
                                ease: "easeOut",
                                delay: i * 0.5
                            }}
                            className="absolute inset-0 border-2 border-accent/40 rounded-[2.5rem]"
                        />
                    ))}

                    <motion.div
                        initial={{ scale: 0.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                            type: "spring",
                            stiffness: 100,
                            damping: 10,
                            duration: 0.6
                        }}
                        className="w-28 h-28 bg-accent rounded-[2rem] flex items-center justify-center shadow-[0_10px_30px_rgba(235,33,46,0.4)] relative z-10"
                    >
                        <span className="text-white font-heading font-black text-6xl select-none">N</span>
                    </motion.div>
                </div>

                {/* Text Animation */}
                <div className="flex flex-col items-center gap-3">
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                        className="text-center"
                    >
                        <h1 className="text-4xl md:text-5xl font-heading font-black tracking-tighter text-foreground select-none">
                            NEWS<span className="text-accent">BITE</span>
                        </h1>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                        className="border-y border-border/60 py-1.5 px-3"
                    >
                        <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[0.4em] text-muted-foreground whitespace-nowrap select-none">
                            The pulse of the nation
                        </p>
                    </motion.div>
                </div>
            </div>

            {/* Bottom Progress  */}
            <div className="absolute bottom-20 flex flex-col items-center gap-3">
                <div className="w-48 h-[2px] bg-muted/40 rounded-full overflow-hidden">
                    <motion.div
                        initial={{ x: "-100%" }}
                        animate={{ x: "0%" }}
                        transition={{
                            duration: 1.2,
                            ease: "easeInOut",
                        }}
                        className="w-full h-full bg-accent"
                    />
                </div>
            </div>
        </motion.div>
    );
};
