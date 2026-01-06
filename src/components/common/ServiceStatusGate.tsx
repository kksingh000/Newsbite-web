'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { MaintenancePage } from './MaintenancePage';

interface ServiceStatusGateProps {
    children: React.ReactNode;
    onStatusChange?: (isOnline: boolean) => void;
}

export const ServiceStatusGate = ({ children, onStatusChange }: ServiceStatusGateProps) => {
    const [isOnline, setIsOnline] = useState<boolean | null>(null);
    const [isChecking, setIsChecking] = useState(true);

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
                // Even if degraded (e.g. 503), if we get a response it's better than nothing
                // But for health check specifically, if it's not ok, maybe it's down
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

    if (isOnline === false) {
        return <MaintenancePage onRetry={checkStatus} />;
    }

    return <>{children}</>;
};
