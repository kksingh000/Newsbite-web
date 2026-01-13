"use client"

import React, { useEffect, useState } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { notificationService, NotificationItem } from "@/services/notification.service"
import { useRouter } from "next/navigation"
import { useSocket } from "@/providers/NotificationProvider"
import { useAuthContext } from "@/providers/AuthProvider"

export function NotificationPopover() {
    const { user } = useAuthContext()
    const [notifications, setNotifications] = useState<NotificationItem[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [unreadCount, setUnreadCount] = useState(0)
    const [loading, setLoading] = useState(false)
    const [hasMore, setHasMore] = useState(true)
    const router = useRouter()
    const socket = useSocket()

    useEffect(() => {
        // Initial load
        fetchNotifications(true)
        fetchUnreadCount()
        // Poll every minute as backup
        const interval = setInterval(() => fetchUnreadCount(), 60000)

        if (socket) {
            socket.on('notification', (newItem: NotificationItem) => {
                setUnreadCount(prev => prev + 1)
                setNotifications(prev => {
                    const exists = prev.find(n => n.id === newItem.id)
                    if (exists) return prev
                    return [{ ...newItem, is_read: false }, ...prev]
                })
            })
        }

        return () => {
            if (socket) socket.off('notification')
            clearInterval(interval)
        }
    }, [socket])

    const fetchUnreadCount = async () => {
        try {
            const count = await notificationService.getUnreadCount()
            if (!user) {
                const readIds = JSON.parse(localStorage.getItem('guest_read_notifications') || '[]');
                setUnreadCount(Math.max(0, count - readIds.length))
            } else {
                setUnreadCount(count)
            }
        } catch (e) {
            console.error(e)
        }
    }

    const fetchNotifications = async (reset = false) => {
        if (loading && !reset) return
        setLoading(true)
        try {
            const cursor = reset ? undefined : notifications[notifications.length - 1]?.id
            const data = await notificationService.getNotifications(cursor, 10) || []

            let processedData = data
            if (!user) {
                const readIds = JSON.parse(localStorage.getItem('guest_read_notifications') || '[]');
                processedData = data.map(n => ({ ...n, is_read: readIds.includes(n.id) }));
            }

            if (data.length < 10) setHasMore(false)
            else setHasMore(true)

            if (reset) {
                setNotifications(processedData)
            } else {
                setNotifications(prev => [...prev, ...processedData])
            }
        } catch (e) {
            console.error(e)
        } finally {
            setLoading(false)
        }
    }

    const handleNotificationClick = async (notification: NotificationItem) => {
        if (!notification.is_read) {
            try {
                if (user) {
                    await notificationService.markAsRead(notification.id)
                } else {
                    const readIds = JSON.parse(localStorage.getItem('guest_read_notifications') || '[]');
                    if (!readIds.includes(notification.id)) {
                        readIds.push(notification.id);
                        localStorage.setItem('guest_read_notifications', JSON.stringify(readIds));
                    }
                }
                setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, is_read: true } : n))
                setUnreadCount(prev => Math.max(0, prev - 1))
            } catch (e) { console.error(e) }
        }
        setIsOpen(false)

        if (notification.reference_id) {
            if (notification.type === 'news') {
                router.push(`/news/${notification.reference_id}`)
            } else if (notification.type === 'article') {
                router.push(`/articles/${notification.reference_id}`)
            }
        }
    }

    const getRelativeTime = (dateString: string) => {
        const now = new Date();
        const past = new Date(dateString);
        const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

        if (diffInSeconds < 60) return 'Just now';
        if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
        if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
        if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
        return past.toLocaleDateString();
    };

    return (
        <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
                <Button variant="ghost" size="icon" className="relative rounded-full text-muted-foreground hover:text-foreground">
                    <Bell className="h-5 w-5" />
                    {unreadCount > 0 && (
                        <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-destructive ring-2 ring-background pointer-events-none" />
                    )}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80 p-0" align="end">
                <div className="flex items-center justify-between px-4 py-3 border-b">
                    <h4 className="font-semibold text-sm">Notifications</h4>
                    {unreadCount > 0 && <span className="text-xs text-muted-foreground">{unreadCount} new</span>}
                </div>
                <ScrollArea className="h-[300px]">
                    {notifications.length === 0 ? (
                        <div className="p-8 text-center text-sm text-muted-foreground">
                            No notifications yet
                        </div>
                    ) : (
                        <div className="grid">
                            {notifications.map((notification) => (
                                <div
                                    key={notification.id}
                                    onClick={() => handleNotificationClick(notification)}
                                    className={`px-4 py-3 cursor-pointer hover:bg-muted/50 transition-colors border-b last:border-0 ${!notification.is_read ? "bg-accent/5 hover:bg-accent/10" : ""
                                        }`}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="h-10 w-10 shrink-0 rounded-lg bg-accent/50 flex items-center justify-center overflow-hidden">
                                            {notification.image ? (
                                                <img
                                                    src={notification.image}
                                                    alt=""
                                                    className="h-full w-full object-cover"
                                                />
                                            ) : (
                                                <Bell className="h-4 w-4 text-muted-foreground" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0 space-y-1.5">
                                            <p className={`text-sm leading-snug ${!notification.is_read ? "font-semibold text-foreground" : "font-medium text-foreground/80"} line-clamp-2`}>
                                                {notification.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                                                {notification.body}
                                            </p>
                                            <p className="text-[10px] text-muted-foreground/60 font-medium pt-0.5">
                                                {getRelativeTime(notification.created_at)}
                                            </p>
                                        </div>
                                        {!notification.is_read && (
                                            <span className="h-2 w-2 rounded-full bg-accent mt-1 shrink-0" />
                                        )}
                                    </div>
                                </div>
                            ))}
                            {hasMore && (
                                <div
                                    className="p-4 flex justify-center"
                                    ref={(el) => {
                                        if (el) {
                                            const observer = new IntersectionObserver(
                                                (entries) => {
                                                    if (entries[0].isIntersecting && !loading) {
                                                        fetchNotifications()
                                                    }
                                                },
                                                { threshold: 0.1 }
                                            )
                                            observer.observe(el)
                                            return () => observer.disconnect()
                                        }
                                    }}
                                >
                                    {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-muted-foreground border-t-transparent" />}
                                </div>
                            )}
                        </div>
                    )}
                </ScrollArea>
            </PopoverContent>
        </Popover >
    )
}
