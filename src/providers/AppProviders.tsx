'use client';

import React, { useState, useEffect } from 'react';
import { AuthProvider } from '@/providers/AuthProvider';
import { SWRProvider } from '@/providers/SWRProvider';
import { NotificationProvider } from '@/providers/NotificationProvider';
import { ThemeProvider } from '@/components/theme-provider';
import { SplashScreen } from '@/components/common/SplashScreen';
import { AnimatePresence } from 'framer-motion';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { ServiceStatusGate } from '@/components/common/ServiceStatusGate';

export function AppProviders({ children }: { children: React.ReactNode }) {
    const [isLoading, setIsLoading] = useState(true);
    const [isServiceChecked, setIsServiceChecked] = useState(false);

    useEffect(() => {
        // Minimum loading time
        const timer = setTimeout(() => {
            if (isServiceChecked) {
                setIsLoading(false);
            }
        }, 2000);

        return () => clearTimeout(timer);
    }, [isServiceChecked]);

    const handleStatusChange = (isOnline: boolean) => {
        setIsServiceChecked(true);
    };

    return (
        <GoogleOAuthProvider clientId={process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || ''}>
            <ThemeProvider
                attribute="class"
                defaultTheme="system"
                enableSystem
                disableTransitionOnChange
            >
                <AuthProvider>
                    <SWRProvider>
                        <NotificationProvider>
                            <ServiceStatusGate onStatusChange={handleStatusChange}>
                                <AnimatePresence mode="wait">
                                    {isLoading && <SplashScreen key="splash" />}
                                </AnimatePresence>
                                <div className={isLoading ? "opacity-0 pointer-events-none" : "animate-in fade-in duration-1000"}>
                                    {children}
                                </div>
                            </ServiceStatusGate>
                        </NotificationProvider>
                    </SWRProvider>
                </AuthProvider>
            </ThemeProvider>
        </GoogleOAuthProvider>
    );
}
