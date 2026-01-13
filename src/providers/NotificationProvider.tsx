'use client';

import { useEffect, createContext, useContext, useState } from 'react';
import { io, Socket } from 'socket.io-client';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

// Create Socket Context
const SocketContext = createContext<Socket | null>(null);

export const useSocket = () => useContext(SocketContext);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [socket, setSocket] = useState<Socket | null>(null);

    useEffect(() => {
        // Initialize Socket.io connection
        let socketUrl = 'http://localhost:3001';
        if (process.env.NEXT_PUBLIC_API_URL) {
            try {
                if (process.env.NEXT_PUBLIC_API_URL.startsWith('http')) {
                    const url = new URL(process.env.NEXT_PUBLIC_API_URL);
                    socketUrl = url.origin;
                } else {
                    socketUrl = process.env.NEXT_PUBLIC_API_URL.replace('/api', '');
                }
            } catch (e) {
                console.error("Invalid API URL", e);
            }
        }

        const newSocket = io(socketUrl, {
            path: '/socket.io',
            withCredentials: true,
            // Removing this because, we are getting errors like(with this enabled): WebSocket is closed before the connection is established
            // transports: ["websocket", "polling"]
        });

        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log('Connected to notification service:', newSocket.id);
        });

        newSocket.on('notification', (data: any) => {
            console.log('Received socket notification:', data);

            const payload = data.data || data;
            const notificationTitle = data.title || payload.title;
            const notificationBody = data.body || payload.body;
            const type = payload.type;

            (toast as any).custom((t: any) => (
                <div
                    className={`${t.visible ? 'animate-in fade-in slide-in-from-top-4' : 'animate-out fade-out slide-out-to-top-2'
                        } max-w-sm w-full bg-background border border-border shadow-2xl rounded-2xl pointer-events-auto flex p-4 cursor-pointer hover:bg-muted/50 transition-all duration-300 ring-1 ring-black/5 dark:ring-white/10`}
                    onClick={() => {
                        handleNotificationClick(payload);
                        (toast as any).dismiss(t.id);
                    }}
                >
                    <div className="flex-shrink-0">
                        <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center overflow-hidden">
                            {payload.image ? (
                                <img
                                    src={payload.image}
                                    alt=""
                                    className="h-full w-full object-cover"
                                />
                            ) : type === 'news' ? (
                                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10l4 4v10a2 2 0 01-2 2z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h4m-4 4h8" /></svg>
                            ) : type === 'article' ? (
                                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
                            ) : (
                                <svg className="h-5 w-5 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                            )}
                        </div>
                    </div>
                    <div className="ml-4 flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-semibold text-foreground leading-snug line-clamp-2">
                                {notificationTitle}
                            </p>
                            <span className="shrink-0 text-[10px] font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full uppercase tracking-wide">
                                {type || 'new'}
                            </span>
                        </div>
                        <p className="mt-1.5 text-xs text-muted-foreground leading-relaxed line-clamp-2">
                            {notificationBody}
                        </p>
                        <div className="mt-3 flex items-center gap-2">
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    handleNotificationClick(payload);
                                    (toast as any).dismiss(t.id);
                                }}
                                className="text-[11px] font-bold px-3 py-1.5 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-all shadow-sm"
                            >
                                Read Now
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    (toast as any).dismiss(t.id);
                                }}
                                className="text-[11px] font-bold px-3 py-1.5 bg-muted text-muted-foreground rounded-lg hover:bg-muted/80 transition-all border border-border"
                            >
                                Dismiss
                            </button>
                        </div>
                    </div>
                </div>
            ) as any, {
                duration: 6000,
                position: 'top-right',
            });
        });

        return () => {
            newSocket.disconnect();
        };
    }, []);

    const handleNotificationClick = (payload: any) => {
        console.log('Navigating for:', payload);
        const refId = payload.reference_id || payload.id;
        const type = payload.type;

        if (refId) {
            if (type === 'article') {
                router.push(`/articles/${refId}`);
            } else if (type === 'news') {
                router.push(`/news/${refId}`);
            }
        }
    };

    return (
        <SocketContext.Provider value={socket}>
            {children}
        </SocketContext.Provider>
    );
}
