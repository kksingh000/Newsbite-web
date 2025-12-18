'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProfileAction, updateProfileAction } from '@/actions/profile.actions';
import { logoutAction } from '@/actions/auth.actions';
import { motion, AnimatePresence } from 'framer-motion';
import {
    User,
    Mail,
    Calendar,
    Edit2,
    Save,
    X,
    LogOut,
    Camera,
    ShieldCheck,
    ArrowLeft,
    CheckCircle2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';

export default function ProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [displayName, setDisplayName] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    const fetchProfile = async () => {
        try {
            setLoading(true);
            setError(null);

            const res = await getProfileAction();
            if (!res.success) {
                if (res.status === 401 || res.status === 403) {
                    router.push('/login');
                    return;
                }
                setError(res.error || 'Failed to fetch profile');
                return;
            }

            const data = res.data;
            setProfile(data);
            setDisplayName(data.display_name || data.name || '');
        } catch (err: any) {
            setError('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProfile();
    }, []);

    const handleSave = async () => {
        if (!displayName.trim()) {
            setError('Display name cannot be empty');
            return;
        }

        try {
            setLoading(true);
            const res = await updateProfileAction({
                display_name: displayName,
            });

            if (!res.success) {
                setError(res.error || 'Update failed');
                return;
            }

            setProfile(res.data);
            setEditMode(false);
            setError(null);
            setSuccessMessage('Profile updated successfully!');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            setError('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSignOut = async () => {
        await logoutAction();
        window.location.href = '/';
    };

    if (loading && !profile) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl border-4 border-accent border-t-transparent animate-spin" />
                    <p className="font-bold text-muted-foreground animate-pulse uppercase tracking-[0.2em] text-xs">Syncing Profile</p>
                </div>
            </div>
        );
    }

    if (error && !profile) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background p-4">
                <div className="bg-destructive/10 border border-destructive/20 p-8 rounded-3xl max-w-md w-full text-center">
                    <p className="text-destructive font-bold mb-4">{error}</p>
                    <Button onClick={() => window.location.reload()} variant="outline">Try Again</Button>
                </div>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-background selection:bg-accent selection:text-accent-foreground">
            {/* Header Hero Area */}
            <div className="h-64 bg-neutral-950 relative overflow-hidden">
                <div className="absolute inset-0 opacity-30">
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent/20 via-transparent to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 max-w-5xl mx-auto px-6 h-32 flex items-end">
                    <div className="flex items-end gap-6 translate-y-12">
                        <div className="relative group">
                            <Avatar className="h-40 w-40 rounded-[2.5rem] border-[6px] border-background shadow-2xl overflow-hidden bg-muted">
                                <AvatarImage src={profile.avatar_url} className="object-cover" />
                                <AvatarFallback className="bg-accent/10 text-accent text-5xl font-black">
                                    {profile.name?.[0] || profile.email?.[0]}
                                </AvatarFallback>
                            </Avatar>
                            <button className="absolute bottom-2 right-2 p-3 bg-accent text-accent-foreground rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0">
                                <Camera size={20} />
                            </button>
                        </div>
                        <div className="mb-6 flex-1">
                            <h1 className="text-4xl lg:text-5xl font-heading font-black tracking-tighter text-foreground">
                                {profile.display_name || profile.name}
                            </h1>
                            <div className="flex items-center gap-2 text-muted-foreground font-bold text-sm tracking-wider uppercase mt-1">
                                <ShieldCheck size={14} className="text-accent" />
                                <span>{profile.role || 'Member'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="max-w-5xl mx-auto px-6 pt-24 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Left Column: Stats & Meta */}
                    <div className="space-y-8">
                        <div className="bg-muted/30 rounded-3xl p-8 border border-border/50">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground mb-6">Account Meta</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center text-accent">
                                        <Mail size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">Email Address</p>
                                        <p className="text-sm font-bold truncate max-w-[180px]">{profile.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-background flex items-center justify-center text-accent">
                                        <Calendar size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground leading-none mb-1">Joined Date</p>
                                        <p className="text-sm font-bold">
                                            {new Date(profile.created_at).toLocaleDateString('en-US', {
                                                month: 'long',
                                                day: 'numeric',
                                                year: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <Button
                            variant="destructive"
                            onClick={handleSignOut}
                            className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-xs gap-3 shadow-xl shadow-destructive/10"
                        >
                            <LogOut size={16} />
                            Terminate Session
                        </Button>
                    </div>

                    {/* Right Column: Settings & Info */}
                    <div className="lg:col-span-2 space-y-8">
                        <AnimatePresence mode="wait">
                            {successMessage && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-600 flex items-center gap-3 font-bold text-sm"
                                >
                                    <CheckCircle2 size={18} />
                                    {successMessage}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <div className="bg-card border border-border/50 rounded-[2rem] p-8 lg:p-12 shadow-sm overflow-hidden relative">
                            <div className="flex items-center justify-between mb-12">
                                <div className="space-y-1">
                                    <h2 className="text-3xl font-heading font-black tracking-tighter">Profile Settings</h2>
                                    <p className="text-sm font-medium text-muted-foreground">Manage your identity across Newsbite.</p>
                                </div>
                                {!editMode ? (
                                    <Button
                                        variant="outline"
                                        onClick={() => setEditMode(true)}
                                        className="rounded-xl font-bold gap-2"
                                    >
                                        <Edit2 size={16} />
                                        Edit
                                    </Button>
                                ) : (
                                    <div className="flex gap-2">
                                        <Button
                                            variant="ghost"
                                            onClick={() => {
                                                setEditMode(false);
                                                setDisplayName(profile.display_name || profile.name);
                                            }}
                                            className="rounded-xl font-bold"
                                        >
                                            <X size={16} />
                                        </Button>
                                        <Button
                                            onClick={handleSave}
                                            disabled={loading}
                                            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl font-bold gap-2"
                                        >
                                            <Save size={16} />
                                            Update
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 gap-10">
                                <div className="space-y-3 group">
                                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground group-focus-within:text-accent transition-colors">
                                        Display Public Name
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                                        {editMode ? (
                                            <Input
                                                value={displayName}
                                                onChange={(e) => setDisplayName(e.target.value)}
                                                className="h-14 pl-12 rounded-2xl font-bold bg-muted/50 border-none focus:ring-2 focus:ring-accent/50 transition-all"
                                            />
                                        ) : (
                                            <div className="h-14 pl-12 pr-4 bg-muted/30 rounded-2xl flex items-center font-bold text-foreground/80">
                                                {profile.display_name || profile.name}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-3 opacity-50 cursor-not-allowed">
                                    <label className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
                                        Bio & Description
                                    </label>
                                    <div className="min-h-[120px] p-6 bg-muted/30 rounded-2xl font-medium text-sm leading-relaxed text-muted-foreground italic">
                                        Biography editing is coming soon to Newsbite.
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Navigation / Features */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="p-6 rounded-3xl bg-muted/20 border border-border/50 hover:border-accent/30 transition-all group cursor-pointer" onClick={() => router.push('/bookmark')}>
                                <h4 className="font-heading font-black text-lg mb-2 group-hover:text-accent transition-colors">Saved Stories</h4>
                                <p className="text-xs font-medium text-muted-foreground">Access all the articles you've bookmarked for later.</p>
                            </div>
                            <div className="p-6 rounded-3xl bg-muted/20 border border-border/50 hover:border-accent/30 transition-all group cursor-pointer" onClick={() => router.push('/')}>
                                <h4 className="font-heading font-black text-lg mb-2 group-hover:text-accent transition-colors">Back to Stream</h4>
                                <p className="text-xs font-medium text-muted-foreground">Return to the latest news and trending articles.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="p-8 text-center">
                <Button
                    variant="ghost"
                    onClick={() => router.push('/')}
                    className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground gap-3 hover:text-foreground"
                >
                    <ArrowLeft size={14} />
                    Exit Profile
                </Button>
            </div>
        </div>
    );
}
