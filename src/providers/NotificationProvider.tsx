'use client';

import { useEffect } from 'react';
import { io } from 'socket.io-client';
import { toast } from 'sonner';
import { getToken, onMessage } from 'firebase/messaging';
import { messaging } from '@/lib/firebase';
import { useAuthContext } from '@/providers/AuthProvider';
import { registerPushTokenAction } from '@/actions/notification.actions';

export function NotificationProvider({ children }: { children: React.ReactNode }) {
    const { user } = useAuthContext();

    useEffect(() => {
        // Initialize Socket.io connection (existing logic)
        const URL = process.env.NEXT_PUBLIC_API_URL?.replace('/api', '') || 'http://localhost:3001';
        const socket = io(URL, {
            path: '/socket.io',
            withCredentials: true,
            transports: ["websocket", "polling"]
        });

        socket.on('connect', () => {
            console.log('Connected to notification service:', socket.id);
        });

        socket.on('notification', (data: { title: string; body: string; data?: any }) => {
            console.log('Received socket notification:', data);
            toast(data.title, {
                description: data.body,
                action: {
                    label: 'View',
                    onClick: () => handleNotificationClick(data),
                },
            });
        });

        return () => {
            socket.disconnect();
        };
    }, []);

    // FCM Integration
    useEffect(() => {
        const initFCM = async () => {
            try {
                const msg = await messaging();
                if (!msg) return;

                if (window.location.hostname !== 'localhost' && !window.isSecureContext) {
                    console.warn("Notifications require a secure context (HTTPS) or localhost. Current context is insecure.");
                    // We don't return here to allow testing if browser allows it, but it's a likely cause of failure.
                }

                const permission = await Notification.requestPermission();
                if (permission === 'granted') {
                    const token = await getToken(msg, {
                        vapidKey: process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY
                    });

                    if (token) {
                        console.log('FCM Token:', token);
                        if (user) {
                            await registerToken(token);
                        }
                    } else {
                        console.log('No registration token available. Request permission to generate one.');
                    }

                    onMessage(msg, (payload) => {
                        console.log('Received foreground message', payload);
                        toast(payload.notification?.title || 'New Notification', {
                            description: payload.notification?.body,
                            action: {
                                label: 'View',
                                onClick: () => {
                                    // payload.data contains extra data
                                    if (payload.data) handleNotificationClick({
                                        title: payload.notification?.title || '',
                                        body: payload.notification?.body || '',
                                        data: payload.data
                                    });
                                }
                            }
                        });
                    });
                }
            } catch (error) {
                console.error('FCM init error:', error);
            }
        };

        if (typeof window !== 'undefined') {
            initFCM();
        }
    }, [user]);

    const registerToken = async (token: string) => {
        try {
            const result = await registerPushTokenAction(token, 'web');
            if (!result.success) {
                console.error('Failed to register push token:', result.error);
            } else {
                console.log('Push token registered successfully');
            }
        } catch (error) {
            console.error('Failed to register push token:', error);
        }
    };

    const handleNotificationClick = (data: { title: string; body: string; data?: any }) => {
        console.log('Notification clicked:', data);
        if (data.data?.type === 'article' && data.data?.id) {
            window.location.href = `/articles/${data.data.id}`;
        } else if (data.data?.type === 'news' && data.data?.id) {
            window.location.href = `/news/${data.data.id}`;
        }
    };

    return <>{children}</>;
}
