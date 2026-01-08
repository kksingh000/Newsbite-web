'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { MaintenancePage } from './MaintenancePage';
import { usePathname } from 'next/navigation';

interface ServiceStatusGateProps {
    children: React.ReactNode;
    onStatusChange?: (isOnline: boolean) => void;
}

export const ServiceStatusGate = ({ children, onStatusChange }: ServiceStatusGateProps) => {
    const [isOnline, setIsOnline] = useState<boolean | null>(null);
    const [maintenanceMessage, setMaintenanceMessage] = useState<string | undefined>(undefined);
    const [isChecking, setIsChecking] = useState(true);
    const pathname = usePathname();

    const checkStatus = useCallback(async () => {
        setIsChecking(true);
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'https://api.newsbite.in/api';

        try {
            // Set a timeout for the fetch
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), 8000);

            const response = await fetch(`${apiUrl}/health`, {
                signal: controller.signal,
                cache: 'no-store'
            });

            clearTimeout(timeoutId);

            if (response.ok) {
                setIsOnline(true);
                onStatusChange?.(true);
            } else {
                // If 503, try to parse message
                if (response.status === 503) {
                    try {
                        const data = await response.json();
                        if (data.maintenance && data.message) {
                            setMaintenanceMessage(data.message);
                        }
                    } catch (e) { }
                }
                setIsOnline(response.ok);
                onStatusChange?.(response.ok);
            }
        } catch (error) {
            console.error('API Health Check failed:', error);
            setIsOnline(false);
            onStatusChange?.(false);
        } finally {
            setIsChecking(false);
        }
    }, [onStatusChange]);

    useEffect(() => {
        checkStatus();
    }, [checkStatus]);

    // Check if current path is exempt from maintenance screen
    const isExempt = pathname?.startsWith('/admin') || pathname?.startsWith('/login') || pathname?.startsWith('/auth');

    if (isOnline === false && !isExempt) {
        return <MaintenancePage onRetry={checkStatus} message={maintenanceMessage} />;
    }

    return <>{children}</>;
};
