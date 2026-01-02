'use client';

import { SWRConfig } from 'swr';
import { ReactNode } from 'react';

interface SWRProviderProps {
    children: ReactNode;
}

export const SWRProvider = ({ children }: SWRProviderProps) => {
    return (
        <SWRConfig
            value={{
                revalidateOnFocus: false, // Don't revalidate when window gets focus
                revalidateOnReconnect: true, // Revalidate when browser regains network connection
                refreshInterval: 0, // Disable polling by default
                dedupingInterval: 60000, // Dedupe requests with the same key in this time span (1 minute)
                keepPreviousData: true, // Keep previous data when key changes (good for pagination)
                shouldRetryOnError: false, // Let's simplify error handling for now unless critical
                onError: (error, key) => {
                    if (error.status !== 403 && error.status !== 404) {
                        // We can send to error logging service here
                        console.error(`SWR Error: ${key}`, error);
                    }
                },
            }}
        >
            {children}
        </SWRConfig>
    );
};
