"use client"

import React, { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Command } from 'lucide-react'
import { GlobalSearchBar } from './GlobalSearchBar'

interface SearchOverlayProps {
    isOpen: boolean;
    onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
    const overlayRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEsc = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose();
        };

        if (isOpen) {
            document.body.style.overflow = 'hidden';
            window.addEventListener('keydown', handleEsc);
        } else {
            document.body.style.overflow = 'unset';
        }

        return () => {
            document.body.style.overflow = 'unset';
            window.removeEventListener('keydown', handleEsc);
        };
    }, [isOpen, onClose]);

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-[120] flex items-start justify-center pt-[15vh] px-4"
                >
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-background/80 backdrop-blur-xl"
                    />

                    {/* Search Container */}
                    <motion.div
                        initial={{ scale: 0.95, opacity: 0, y: -20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.95, opacity: 0, y: -20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-2xl bg-card border border-border/50 shadow-2xl rounded-3xl p-3"
                    >
                        <div className="flex items-center justify-between mb-4 px-4 pt-4 pb-2">
                            <div className="flex items-center gap-2 text-accent">
                                <Command size={16} />
                                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Global Intelligence Search</span>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-muted rounded-full transition-colors"
                                aria-label="Close search"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <GlobalSearchBar
                            mode="global"
                            className="w-full shadow-none border-none bg-transparent"
                            placeholder="Type keyword, sector, or analyst name..."
                            onResultSelect={onClose}
                            autoFocus={true}
                        />

                        <div className="mt-4 px-6 py-4 border-t border-border/20 flex items-center justify-between text-muted-foreground">
                            <div className="flex gap-4">
                                <div className="flex items-center gap-1.5">
                                    <kbd className="px-1.5 py-0.5 bg-muted rounded border border-border/50 text-[10px] font-bold">ESC</kbd>
                                    <span className="text-[9px] font-bold uppercase tracking-widest">Close</span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <kbd className="px-1.5 py-0.5 bg-muted rounded border border-border/50 text-[10px] font-bold">↵</kbd>
                                    <span className="text-[9px] font-bold uppercase tracking-widest">Select</span>
                                </div>
                            </div>
                            <span className="text-[9px] font-bold uppercase tracking-tighter">Bureaus Quantum Search Engine v2.0</span>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
