'use client';

import { useEffect } from 'react';
import { Button } from "@/components/ui/button";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error('Unhandled error:', error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6 text-center px-4">
            <div className="space-y-2">
                <h2 className="text-2xl font-bold font-montserrat text-gray-800 dark:text-gray-200">
                    Something went wrong!
                </h2>
                <p className="text-gray-600 dark:text-gray-400 font-inter max-w-md mx-auto">
                    We encountered an error while loading this page. This might be a temporary issue.
                </p>
            </div>
            <div className="flex gap-4 justify-center">
                <Button
                    onClick={() => reset()}
                    variant="default"
                    className="bg-blue-600 hover:bg-blue-700"
                >
                    Try again
                </Button>
                <Button
                    onClick={() => window.location.reload()}
                    variant="outline"
                >
                    Reload Page
                </Button>
            </div>
        </div>
    );
}
