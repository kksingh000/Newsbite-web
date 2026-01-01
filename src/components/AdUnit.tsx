'use client';

import { useEffect } from 'react';

type AdUnitProps = {
    slotId: string;
    format?: 'auto' | 'fluid' | 'rectangle' | 'horizontal' | 'vertical';
    layoutKey?: string;
    responsive?: boolean;
    className?: string;
    style?: React.CSSProperties;
};

declare global {
    interface Window {
        adsbygoogle: any[];
    }
}

const AdUnit = ({
    slotId,
    format = 'auto',
    layoutKey,
    responsive = true,
    className,
    style,
}: AdUnitProps) => {
    useEffect(() => {
        try {
            if (typeof window !== 'undefined') {
                (window.adsbygoogle = window.adsbygoogle || []).push({});
            }
        } catch (err) {
            console.error('AdSense error:', err);
        }
    }, []);

    return (
        <div
            className={`ad-container overflow-hidden my-4 flex justify-center items-center bg-gray-50/50 dark:bg-gray-900/50 rounded-lg border border-dashed border-gray-200 dark:border-gray-800 p-2 ${className || ''
                }`}
            style={{ minHeight: '100px', ...style }}
        >
            <ins
                className="adsbygoogle"
                style={{ display: 'block', width: '100%' }}
                data-ad-client="ca-pub-5036462410327359"
                data-ad-slot={slotId}
                data-ad-format={format}
                data-full-width-responsive={responsive}
                data-ad-layout-key={layoutKey}
            />
            <span className="sr-only">Advertisement</span>
        </div>
    );
};

export default AdUnit;
