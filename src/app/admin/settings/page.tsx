'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Settings,
    Shield,
    Bell,
    Globe,
    Zap,
    Database,
    Lock,
    Eye,
    Smartphone,
    Save,
    RotateCcw
} from 'lucide-react';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/card";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';

export default function AdminSettingsPage() {
    const [isLoading, setIsLoading] = useState(false);

    const handleSave = () => {
        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            toast.success("Global configurations synchronized");
        }, 1200);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 selection:bg-accent selection:text-accent-foreground pb-20"
        >
            {/* Header Area */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Control Center</h1>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <Settings size={14} className="text-accent" />
                        Platform Core Configurations
                    </p>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="outline" className="h-12 rounded-2xl gap-2 font-bold border-border/50">
                        <RotateCcw size={18} />
                        Revert
                    </Button>
                    <Button
                        onClick={handleSave}
                        disabled={isLoading}
                        className="h-12 px-8 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-accent/20"
                    >
                        <Save size={18} />
                        {isLoading ? "Saving..." : "Save Changes"}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
                {/* Navigation / Sidebar for Settings (Internal) */}
                <div className="xl:col-span-1 space-y-4">
                    {[
                        { id: 'general', label: 'General Ecosystem', icon: Globe, active: true },
                        { id: 'security', label: 'Security Protocols', icon: Shield, active: false },
                        { id: 'broadcast', label: 'Broadcast Filters', icon: Zap, active: false },
                        { id: 'app', label: 'Mobile Integration', icon: Smartphone, active: false },
                        { id: 'database', label: 'Data Architecture', icon: Database, active: false },
                    ].map((item) => (
                        <div
                            key={item.id}
                            className={cn(
                                "flex items-center gap-4 p-5 rounded-3xl border transition-all cursor-pointer group",
                                item.active
                                    ? "bg-accent border-accent text-accent-foreground shadow-xl shadow-accent/20"
                                    : "bg-card border-border/50 text-muted-foreground hover:border-accent/40"
                            )}
                        >
                            <div className={cn(
                                "p-2 rounded-xl transition-colors",
                                item.active ? "bg-white/20" : "bg-muted group-hover:bg-accent/10 group-hover:text-accent"
                            )}>
                                <item.icon size={20} />
                            </div>
                            <span className="font-black uppercase tracking-widest text-[10px]">{item.label}</span>
                        </div>
                    ))}
                </div>

                {/* Settings Fields */}
                <div className="xl:col-span-2 space-y-8">
                    <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
                        <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                            <CardTitle className="text-2xl font-black tracking-tighter">Global Parameters</CardTitle>
                            <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Core identity and operational toggles</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Publication Name</Label>
                                    <Input defaultValue="Newsbite Digital" className="h-12 rounded-xl border-border/50 bg-background font-bold" />
                                </div>
                                <div className="space-y-3">
                                    <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Primary Region</Label>
                                    <Input defaultValue="Global / USA" className="h-12 rounded-xl border-border/50 bg-background font-bold" />
                                </div>
                            </div>

                            <div className="space-y-6 pt-6 border-t border-border/50">
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border/20">
                                    <div className="space-y-1">
                                        <p className="font-bold text-sm">Guest Sentiment Access</p>
                                        <p className="text-xs text-muted-foreground">Allow non-registered users to participate in polls.</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border/20">
                                    <div className="space-y-1">
                                        <p className="font-bold text-sm">Maintenance Protocols</p>
                                        <p className="text-xs text-muted-foreground">Display "System Update" banner globally.</p>
                                    </div>
                                    <Switch />
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-border/20">
                                    <div className="space-y-1">
                                        <p className="font-bold text-sm">Automated Archiving</p>
                                        <p className="text-xs text-muted-foreground">Move articles to archive after 365 days.</p>
                                    </div>
                                    <Switch defaultChecked />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
                        <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                            <CardTitle className="text-2xl font-black tracking-tighter">Security Firewall</CardTitle>
                            <CardDescription className="text-xs font-bold uppercase tracking-widest text-muted-foreground/60">Infrastructure protection settings</CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 space-y-6">
                            <div className="flex items-start gap-4 p-4 rounded-2xl bg-destructive/5 border border-destructive/20 select-none">
                                <div className="p-2 rounded-xl bg-destructive/10 text-destructive mt-1">
                                    <Lock size={18} />
                                </div>
                                <div className="space-y-1">
                                    <p className="font-bold text-sm text-destructive">Administrative Lockdown</p>
                                    <p className="text-[11px] font-medium text-destructive/70 leading-relaxed uppercase tracking-wider">Restricts all editorial actions to internal IP addresses only. Activating this may log you out of current session.</p>
                                    <Button variant="ghost" className="text-[10px] font-black uppercase tracking-widest text-destructive hover:bg-destructive/10 p-0 h-auto mt-2">Initialize Lockdown</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </motion.div>
    );
}

function cn(...classes: any[]) {
    return classes.filter(Boolean).join(' ');
}
