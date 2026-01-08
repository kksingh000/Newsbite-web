"use client";

import { useEffect, useState } from "react";
import { Users, Shield, Trash2, Mail, Calendar, Search, MoreVertical } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { format } from "date-fns";
import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface User {
    id: string;
    email: string;
    display_name: string | null;
    avatar_url: string | null;
    role: "USER" | "ADMIN";
    created_at: string;
}

export default function UsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState("");

    const fetchUsers = async () => {
        try {
            const { data } = await api.get("/auth/users");
            setUsers(data.users || []);
        } catch (error) {
            toast.error("Failed to fetch users");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this user? This action cannot be undone.")) return;
        try {
            await api.delete(`/auth/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            toast.success("User deleted successfully");
        } catch (error) {
            toast.error("Failed to delete user");
        }
    };

    const handleRoleUpdate = async (id: string, newRole: "USER" | "ADMIN") => {
        try {
            await api.patch(`/auth/users/${id}/role`, { role: newRole });
            setUsers(users.map(u => u.id === id ? { ...u, role: newRole } : u));
            toast.success(`User role updated to ${newRole}`);
        } catch (error) {
            toast.error("Failed to update role");
        }
    };

    const filteredUsers = users.filter(u =>
        u.email.toLowerCase().includes(search.toLowerCase()) ||
        (u.display_name || "").toLowerCase().includes(search.toLowerCase())
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8 pb-20"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">
                        User Directory
                    </h1>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2 mt-2">
                        <Users size={14} className="text-indigo-500" />
                        Manage Access & Permissions
                    </p>
                </div>
                <div className="relative group w-full md:w-96">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-indigo-500 transition-colors" size={18} />
                    <Input
                        placeholder="Search users by email or name..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="h-12 pl-12 rounded-2xl bg-card border-border/50 focus:ring-2 focus:ring-indigo-500/50 font-bold shadow-sm"
                    />
                </div>
            </div>

            <Card className="rounded-[2.5rem] border-border/50 bg-card/50 backdrop-blur-md shadow-xl overflow-hidden">
                <CardHeader className="p-8 border-b border-border/10">
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xl font-black tracking-tighter uppercase tracking-widest text-xs text-muted-foreground">
                            Registered Users ({filteredUsers.length})
                        </CardTitle>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    {loading ? (
                        <div className="p-10 space-y-4">
                            {[1, 2, 3].map(i => <div key={i} className="h-20 bg-muted/20 rounded-2xl animate-pulse" />)}
                        </div>
                    ) : filteredUsers.length === 0 ? (
                        <div className="p-20 text-center text-muted-foreground italic">
                            No users found matching your search.
                        </div>
                    ) : (
                        <div className="divide-y divide-border/10">
                            <AnimatePresence>
                                {filteredUsers.map((user) => (
                                    <motion.div
                                        key={user.id}
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="p-6 hover:bg-muted/30 transition-colors flex flex-col md:flex-row items-center gap-6 group"
                                    >
                                        <Avatar className="h-14 w-14 border-2 border-border/50">
                                            <AvatarImage src={user.avatar_url || undefined} />
                                            <AvatarFallback className="font-black bg-indigo-500/10 text-indigo-500">
                                                {user.display_name?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>

                                        <div className="flex-1 min-w-0 text-center md:text-left space-y-1">
                                            <h3 className="font-bold text-lg text-foreground truncate">
                                                {user.display_name || "Anonymous User"}
                                            </h3>
                                            <div className="flex items-center justify-center md:justify-start gap-3 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1.5">
                                                    <Mail size={12} /> {user.email}
                                                </span>
                                                <span className="w-1 h-1 rounded-full bg-border" />
                                                <span className="flex items-center gap-1.5" title={new Date(user.created_at).toLocaleString()}>
                                                    <Calendar size={12} /> {format(new Date(user.created_at), 'MMM d, yyyy')}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-4">
                                            <Badge variant={user.role === 'ADMIN' ? 'default' : 'secondary'} className={
                                                `px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest ` +
                                                (user.role === 'ADMIN' ? 'bg-indigo-500 text-white hover:bg-indigo-600' : 'bg-muted text-muted-foreground')
                                            }>
                                                {user.role}
                                            </Badge>

                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" size="icon" className="h-9 w-9 rounded-xl hover:bg-background border border-transparent hover:border-border/50 shadow-sm opacity-0 group-hover:opacity-100 transition-all">
                                                        <MoreVertical size={16} />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end" className="w-48 rounded-2xl p-2">
                                                    <DropdownMenuItem
                                                        className="font-bold gap-2 cursor-pointer"
                                                        onClick={() => handleRoleUpdate(user.id, user.role === 'ADMIN' ? 'USER' : 'ADMIN')}
                                                    >
                                                        <Shield size={14} className="text-indigo-500" />
                                                        {user.role === 'ADMIN' ? 'Demote to User' : 'Promote to Admin'}
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem
                                                        className="font-bold gap-2 cursor-pointer text-destructive focus:text-destructive"
                                                        onClick={() => handleDelete(user.id)}
                                                    >
                                                        <Trash2 size={14} /> Delete User
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    )}
                </CardContent>
            </Card>
        </motion.div>
    );
}
