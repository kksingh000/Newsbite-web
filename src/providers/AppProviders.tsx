'use client';

import React, { useState, useEffect } from 'react';
import { AuthProvider } from '@/providers/AuthProvider';
import { NotificationProvider } from '@/providers/NotificationProvider';
import { ThemeProvider } from '@/components/theme-provider';
import { SplashScreen } from '@/components/common/SplashScreen';
import { AnimatePresence } from 'framer-motion';

export function AppProviders({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate a minimum loading time for the splash screen
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
        >
            <AuthProvider>
                <NotificationProvider>
                    <AnimatePresence mode="wait">
                        {isLoading && <SplashScreen key="splash" />}
                    </AnimatePresence>
                    {!isLoading && (
                        <div className="animate-in fade-in duration-1000">
                            {children}
                        </div>
                    )}
                </NotificationProvider>
            </AuthProvider>
        </ThemeProvider>
    );
}
