'use client';

import { useEffect } from 'react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex flex-col items-center justify-center min-h-[400px] p-4 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Something went wrong!</h2>
            <div className="bg-red-50 text-red-800 p-4 rounded-lg mb-6 max-w-lg overflow-auto text-left">
                <p className="font-mono text-sm">{error.toString()}</p>
                {error.digest && (
                    <p className="font-mono text-xs mt-2 text-red-600">Digest: {error.digest}</p>
                )}
            </div>
            <button
                onClick={
                    // Attempt to recover by trying to re-render the segment
                    () => reset()
                }
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
                Try again
            </button>
        </div>
    );
}
