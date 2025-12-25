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
        const URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:3001';
        const newSocket = io(URL, {
            path: '/socket.io',
            withCredentials: true,
            transports: ["websocket", "polling"]
        });

        setSocket(newSocket);

        newSocket.on('connect', () => {
            console.log('Connected to notification service:', newSocket.id);
        });

        newSocket.on('notification', (data: any) => {
            console.log('Received socket notification:', data);

            // Normalize payload: sometimes data is nested in data.data or sent flat
            const payload = data.data || data;
            const notificationTitle = data.title || payload.title;
            const notificationBody = data.body || payload.body;

            toast(notificationTitle, {
                description: notificationBody,
                action: {
                    label: 'View',
                    onClick: () => handleNotificationClick(payload),
                },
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
