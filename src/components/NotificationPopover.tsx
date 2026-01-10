"use client"

import React, { useEffect, useState } from "react"
import { Bell } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { ScrollArea } from "@/components/ui/scroll-area"
import { notificationService, NotificationItem } from "@/services/notification.service"
import { useRouter } from "next/navigation"
import { useSocket } from "@/providers/NotificationProvider"

export function NotificationPopover() {
    const [notifications, setNotifications] = useState<NotificationItem[]>([])
    const [isOpen, setIsOpen] = useState(false)
    const [unreadCount, setUnreadCount] = useState(0)
    const router = useRouter()
    const socket = useSocket()

    useEffect(() => {
        fetchNotifications()
        // Poll every minute as backup
        const interval = setInterval(fetchNotifications, 60000)

        if (socket) {
            socket.on('notification', (newItem: any) => {
                // Ensure data shape matches NotificationItem
                const notif: NotificationItem = {
                    id: newItem.id || Date.now().toString(),
                    title: newItem.title,
                    body: newItem.body,
                    type: newItem.type || 'system',
                    reference_id: newItem.reference_id,
                    image: newItem.image,
                    is_read: false,
                    created_at: new Date().toISOString()
                }

                setNotifications(prev => [notif, ...prev])
                setUnreadCount(prev => prev + 1)
            })
        }

        return () => {
            if (socket) socket.off('notification')
            clearInterval(interval)
        }
    }, [socket])

    const fetchNotifications = async () => {
        try {
            const data = await notificationService.getNotifications() || []
            setNotifications(data)
            setUnreadCount(data.filter(n => !n.is_read).length)
        } catch (e) {
            console.error(e)
        }
    }

    const handleNotificationClick = async (notification: NotificationItem) => {
        if (!notification.is_read) {
            try {
                await notificationService.markAsRead(notification.id)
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
                                        {/* Image or Icon */}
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
                        </div>
                    )}
                </ScrollArea>
            </PopoverContent>
        </Popover>
    )
}
