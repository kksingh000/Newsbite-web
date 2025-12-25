'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
    Search,
    Plus,
    RefreshCw,
    MoreHorizontal,
    Edit,
    Trash2,
    CheckCircle,
    XCircle,
    Megaphone,
    MonitorPlay,
    LayoutTemplate
} from 'lucide-react';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Card,
    CardHeader,
    CardTitle,
    CardDescription,
    CardContent
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

interface AdItem {
    id: string;
    title: string;
    image_url: string;
    redirect_url?: string;
    type: 'banner' | 'fullscreen';
    position?: string;
    is_active: boolean;
    impressions: number;
    clicks: number;
    created_at: string;
}

export default function AdminAdsPage() {
    const router = useRouter();
    const [ads, setAds] = useState<AdItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [search, setSearch] = useState('');

    const fetchAds = async () => {
        setIsLoading(true);
        try {
            // Fetch ALL ads (including inactive) via admin route
            const response = await api.get('/ads/admin/all');
            if (response.data) {
                setAds(response.data);
            } else {
                setAds([]);
            }
        } catch (err: any) {
            toast.error('Failed to fetch advertisements');
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchAds();
    }, []);

    const handleDelete = async (id: string) => {
        try {
            await api.delete(`/ads/${id}`);
            setAds(ads.filter((ad) => ad.id !== id));
            toast.success('Advertisement removed');
        } catch (err: any) {
            toast.error('Removal failed');
        }
    };

    const handleToggleStatus = async (id: string, currentStatus: boolean) => {
        try {
            await api.patch(`/ads/${id}`, { is_active: !currentStatus });
            setAds(ads.map((ad) =>
                ad.id === id ? { ...ad, is_active: !currentStatus } : ad
            ));
            toast.success(`Ad ${!currentStatus ? 'Activated' : 'Deactivated'}`);
        } catch (err: any) {
            toast.error('Status update failed');
        }
    };

    const filteredAds = ads.filter((ad) =>
        ad.title.toLowerCase().includes(search.toLowerCase())
    );

    const getCTR = (clicks: number, impressions: number) => {
        if (!impressions) return '0.00%';
        return ((clicks / impressions) * 100).toFixed(2) + '%';
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-10 selection:bg-accent selection:text-accent-foreground"
        >
            {/* Control Bar */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1">
                    <h1 className="text-4xl font-heading font-black tracking-tighter text-foreground">Ad Campaigns</h1>
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                        <Megaphone size={14} className="text-accent" />
                        Monetization & Promotion
                    </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative group flex-1 min-w-[300px]">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                        <Input
                            placeholder="Search campaigns..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="h-12 pl-12 rounded-2xl bg-card border-border/50 focus:ring-2 focus:ring-accent/50 font-bold"
                        />
                    </div>

                    <Button
                        onClick={() => router.push('/admin/ads/new')}
                        className="h-12 px-6 rounded-2xl bg-accent text-accent-foreground hover:bg-accent/90 font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-accent/20"
                    >
                        <Plus size={18} />
                        New Campaign
                    </Button>

                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={fetchAds}
                        disabled={isLoading}
                        className="h-12 w-12 rounded-2xl hover:bg-muted"
                    >
                        <RefreshCw size={18} className={isLoading ? "animate-spin" : ""} />
                    </Button>
                </div>
            </div>

            {/* Ads Table Card */}
            <Card className="rounded-[2.5rem] border-border/50 overflow-hidden shadow-2xl shadow-accent/5 bg-card/50 backdrop-blur-md">
                <CardHeader className="p-8 border-b border-border/50 bg-muted/20">
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-2xl font-black tracking-tighter">Active Campaigns</CardTitle>
                            <CardDescription className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60 mt-1">
                                {filteredAds.length} campaigns found
                            </CardDescription>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="p-0">
                    <div className="overflow-x-auto">
                        <Table>
                            <TableHeader className="bg-muted/30">
                                <TableRow className="hover:bg-transparent border-border/50">
                                    <TableHead className="w-[40%] pl-8 text-[11px] font-black uppercase tracking-widest py-6">Campaign & Creative</TableHead>
                                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Type</TableHead>
                                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Performance</TableHead>
                                    <TableHead className="text-[11px] font-black uppercase tracking-widest py-6">Status</TableHead>
                                    <TableHead className="pr-8 text-right text-[11px] font-black uppercase tracking-widest py-6">Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                <AnimatePresence mode="popLayout">
                                    {isLoading ? (
                                        [1, 2, 3].map((i) => (
                                            <TableRow key={i} className="animate-pulse border-border/10">
                                                <TableCell colSpan={5} className="py-10 px-8">
                                                    <div className="h-6 bg-muted rounded-full w-2/3" />
                                                </TableCell>
                                            </TableRow>
                                        ))
                                    ) : filteredAds.map((ad) => (
                                        <motion.tr
                                            key={ad.id}
                                            layout
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            exit={{ opacity: 0 }}
                                            className="group border-border/50 hover:bg-muted/30 transition-colors"
                                        >
                                            <TableCell className="pl-8 py-6">
                                                <div className="flex items-center gap-4">
                                                    <div className="w-16 h-16 rounded-xl bg-muted overflow-hidden">
                                                        <img src={ad.image_url} alt={ad.title} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div className="space-y-1">
                                                        <p className="font-black text-foreground group-hover:text-accent transition-colors leading-tight">{ad.title}</p>
                                                        <p className="text-xs font-medium text-muted-foreground truncate max-w-[200px]">{ad.redirect_url || 'No redirect URL'}</p>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-6">
                                                <Badge variant="outline" className="rounded-lg font-bold border-border/50 bg-background/50 px-2.5 py-1 capitalize gap-2">
                                                    {ad.type === 'fullscreen' ? <MonitorPlay size={12} /> : <LayoutTemplate size={12} />}
                                                    {ad.type}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="py-6">
                                                <div className="space-y-1">
                                                    <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                                                        <span>{ad.impressions.toLocaleString()} <span className="text-muted-foreground font-medium">Views</span></span>
                                                    </div>
                                                    <div className="flex items-center gap-2 text-xs font-bold text-accent">
                                                        <span>{ad.clicks.toLocaleString()} <span className="text-muted-foreground font-medium">Clicks</span></span>
                                                        <span className="text-muted-foreground text-[10px]">({getCTR(ad.clicks, ad.impressions)})</span>
                                                    </div>
                                                </div>
                                            </TableCell>
                                            <TableCell className="py-6">
                                                <Badge className={`gap-1.5 font-bold ${ad.is_active ? 'bg-green-500/10 text-green-500 hover:bg-green-500/20 border-green-500/20' : 'bg-red-500/10 text-red-500 hover:bg-red-500/20 border-red-500/20'}`}>
                                                    {ad.is_active ? <CheckCircle size={12} /> : <XCircle size={12} />}
                                                    {ad.is_active ? 'Active' : 'Inactive'}
                                                </Badge>
                                            </TableCell>
                                            <TableCell className="pr-8 py-6 text-right">
                                                <DropdownMenu>
                                                    <DropdownMenuTrigger asChild>
                                                        <Button variant="ghost" size="icon" className="h-10 w-10 rounded-xl hover:bg-background shadow-sm">
                                                            <MoreHorizontal size={18} />
                                                        </Button>
                                                    </DropdownMenuTrigger>
                                                    <DropdownMenuContent align="end" className="w-56 rounded-2xl p-2 border-border/50 shadow-2xl">
                                                        <DropdownMenuLabel className="text-[10px] font-black uppercase tracking-widest text-muted-foreground px-2 py-1.5">Action Center</DropdownMenuLabel>
                                                        <DropdownMenuSeparator />

                                                        <DropdownMenuItem onClick={() => handleToggleStatus(ad.id, ad.is_active)} className="rounded-xl font-bold cursor-pointer py-3 gap-3">
                                                            {ad.is_active ? <XCircle size={16} className="text-orange-500" /> : <CheckCircle size={16} className="text-green-500" />}
                                                            {ad.is_active ? 'Deactivate Campaign' : 'Activate Campaign'}
                                                        </DropdownMenuItem>

                                                        <DropdownMenuItem onClick={() => router.push(`/admin/ads/new?id=${ad.id}`)} className="rounded-xl font-bold cursor-pointer py-3 gap-3">
                                                            <Edit size={16} className="text-accent" /> Edit Details
                                                        </DropdownMenuItem>

                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem onClick={() => handleDelete(ad.id)} className="rounded-xl font-bold cursor-pointer py-3 gap-3 text-destructive focus:bg-destructive focus:text-destructive-foreground">
                                                            <Trash2 size={16} /> Delete Campaign
                                                        </DropdownMenuItem>
                                                    </DropdownMenuContent>
                                                </DropdownMenu>
                                            </TableCell>
                                        </motion.tr>
                                    ))}
                                </AnimatePresence>
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    );
}
