'use client';

import React, { useState } from 'react';
import Image, { ImageProps } from 'next/image';
import { cn } from '@/lib/utils';
import { getImageUrl } from '@/lib/image-utils';

interface OptimizedImageProps extends Omit<ImageProps, 'src'> {
    src?: string | null;
    fallbackSrc?: string;
    containerClassName?: string;
}

export function OptimizedImage({
    src,
    alt,
    className,
    containerClassName,
    fallbackSrc = '/placeholder.jpg',
    fill = true,
    ...props
}: OptimizedImageProps) {
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(false);

    // Ensure we have a valid source
    const finalSrc = !error ? getImageUrl(src) || fallbackSrc : fallbackSrc;

    return (
        <div className={cn("relative overflow-hidden bg-muted/20", containerClassName, fill ? "w-full h-full" : "")}>
            <Image
                src={finalSrc}
                alt={alt}
                fill={fill}
                className={cn(
                    "transition-all duration-700 ease-in-out",
                    isLoading ? "scale-105 blur-lg opacity-0" : "scale-100 blur-0 opacity-100",
                    className
                )}
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    setError(true);
                    setIsLoading(false);
                }}
                sizes={props.sizes || "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"}
                {...props}
            />
            {isLoading && (
                <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
        </div>
    );
}
