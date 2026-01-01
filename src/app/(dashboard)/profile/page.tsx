'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { getProfileAction, updateProfileAction, uploadProfileImageAction } from '@/actions/profile.actions';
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
    CheckCircle2,
    Clock,
    UserCircle,
    FileText
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { getImageUrl } from '@/lib/utils';
import { toast } from 'sonner';
import { useAuthContext } from '@/providers/AuthProvider';

interface UserProfile {
    id: string;
    email: string;
    name: string;
    display_name?: string;
    avatar_url?: string;
    role?: string;
    bio?: string;
    created_at: string;
}

export default function ProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [displayName, setDisplayName] = useState('');
    const [bio, setBio] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const { mutate: mutateAuth } = useAuthContext();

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
            setDisplayName(data.display_name || data.name || data.email?.split('@')[0] || '');
            setBio(data.bio || '');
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
        const nameToSave = displayName.trim();
        if (!nameToSave) {
            setError('Display name cannot be empty');
            return;
        }

        try {
            setLoading(true);
            const res = await updateProfileAction({
                display_name: nameToSave,
                bio: bio,
            });

            if (!res.success) {
                setError(res.error || 'Update failed');
                return;
            }

            setProfile(res.data);
            await mutateAuth(); // Sync with global auth state
            setEditMode(false); 
            setError(null);
            setSuccessMessage('Profile updated successfully!');
            setTimeout(() => setSuccessMessage(null), 3000);
        } catch (err: any) {
            setError('Failed to  update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error("File size too large (max 5MB)");
            return;
        }

        try {
            setUploading(true);
            const formData = new FormData();
            formData.append('file', file);

            // 1. Upload the file
            const uploadRes = await uploadProfileImageAction(formData);

            if (!uploadRes.success) {
                toast.error(uploadRes.error);
                return;
            }

            if (!uploadRes.data || !uploadRes.data.url) {
                toast.error("Failed to upload image: No URL returned");
                return;
            }

            // The backend returns { url: "/api/storage/view?key=..." }
            const imageUrl = uploadRes.data.url;

            // 2. Link the new URL to the user profile
            const updateRes = await updateProfileAction({
                avatar_url: imageUrl
            });

            if (updateRes.success) {
                setProfile(updateRes.data);
                await mutateAuth(); // Sync with global auth state
                toast.success("Profile picture updated!");
            } else {
                toast.error("Failed to link new profile picture");
            }

        } catch (error) {
            console.error(error);
            toast.error("An error occurred during upload");
        } finally {
            setUploading(false);
            // Reset input
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleSignOut = async () => {
        await logoutAction();
        window.location.href = '/';
    };

    // We no longer return early here to ensure the priority hero image is always in the DOM
    const dataLoading = loading && !profile;

    // We'll show an error state if needed, but still try to render the shell
    if (error && !profile) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-background p-4 text-foreground">
                <div className="bg-destructive/10 border border-destructive/20 p-8 rounded-2xl max-w-md w-full text-center">
                    <p className="text-destructive font-bold mb-4">{error}</p>
                    <Button onClick={() => window.location.reload()} variant="outline">Try Again</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background text-foreground selection:bg-primary/20 overflow-x-hidden">
            {/* User Profile Hero */}
            <div className="relative h-72 lg:h-96 w-full overflow-hidden border-b border-border/40">
                {/* Architectural Grid Background */}
                <div className="absolute inset-0 z-0 opacity-[0.03] pointer-events-none">
                    <div className="absolute inset-0" style={{ backgroundImage: 'linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)', backgroundSize: '6rem 6rem' }}></div>
                </div>

                {/* Banner Image with Intelligent Filter */}
                <Image
                    src="/newsbite-banner.jpeg"
                    alt=""
                    fill
                    className="object-cover opacity-20 grayscale scale-105 contrast-125"
                    priority
                    sizes="100vw"
                />

                {/* Brand Signature */}
                <div className="absolute top-12 left-10 flex items-center gap-3 animate-in fade-in slide-in-from-left-8 duration-1000">
                    <div className="w-10 h-10 bg-foreground rounded-xl flex items-center justify-center luxury-shadow">
                        <span className="text-background font-serif font-black text-2xl">N</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-serif font-bold tracking-tight leading-none text-foreground">
                            NEWS<span className="opacity-50 font-normal italic">BITE</span>
                        </span>
                        <span className="text-[9px] font-mono font-bold tracking-[0.4em] uppercase opacity-40 mt-1">NewsBite Account</span>
                    </div>
                </div>

                {/* Status Accents */}
                <div className="absolute top-12 right-10 flex flex-col items-end gap-2 animate-in fade-in slide-in-from-right-8 duration-1000">
                    <div className="flex items-center gap-3">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                        </span>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-foreground/60">Profile Active</span>
                    </div>
                    <div className="h-[1px] w-24 bg-gradient-to-l from-border/40 to-transparent"></div>
                </div>
            </div>

            {/* Profile Avatar Strategy */}
            <div className="max-w-7xl mx-auto px-6 -mt-20 relative z-20">
                <div className="flex flex-col md:flex-row items-center md:items-end gap-8">
                    <div className="relative group animate-in fade-in zoom-in-75 duration-1000">
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                        <div className="relative h-44 w-44 rounded-[2.5rem] bg-background border-8 border-background luxury-shadow overflow-hidden group/avatar">
                            {profile?.avatar_url ? (
                                <Image
                                    src={getImageUrl(profile.avatar_url) || ''}
                                    alt={profile.name || 'User Profile'}
                                    fill
                                    className="object-cover transition-transform duration-700 group-hover/avatar:scale-110"
                                />
                            ) : (
                                <div className="absolute inset-0 flex items-center justify-center bg-primary/5 text-primary text-5xl font-serif font-bold">
                                    {profile?.name?.[0] || profile?.email?.[0] || '?'}
                                </div>
                            )}

                            {/* Overlay Interaction */}
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={uploading || dataLoading}
                                className="absolute inset-0 bg-black/40 opacity-0 group-hover/avatar:opacity-100 transition-opacity flex items-center justify-center disabled:hidden cursor-pointer"
                            >
                                {uploading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <Camera size={28} className="text-white" />
                                )}
                            </button>
                        </div>
                    </div>

                    <div className="mb-4 text-center md:text-left animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 fill-mode-both">
                        {dataLoading ? (
                            <div className="h-12 w-64 bg-muted/20 animate-pulse rounded-2xl mb-4" />
                        ) : (
                            <h1 className="text-5xl md:text-6xl font-serif font-bold tracking-tight luxury-gradient-text mb-4">
                                {profile?.display_name || profile?.name}
                            </h1>
                        )}
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <div className="px-4 py-1.5 rounded-full bg-primary text-primary-foreground font-mono font-bold text-[10px] tracking-widest uppercase flex items-center gap-2 shadow-lg shadow-primary/20">
                                <ShieldCheck size={14} />
                                {profile?.role || 'Member'}
                            </div>
                            <div className="h-4 w-[1px] bg-border/40"></div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-40">Verified Profile</span>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Account Information Sidebar */}
                    <div className="lg:col-span-4 space-y-8 animate-in fade-in slide-in-from-left-8 duration-1000 delay-400 fill-mode-both">
                        <section className="glass-morphism rounded-[2.5rem] p-8 luxury-shadow relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-10 opacity-[0.03] group-hover:scale-110 transition-transform duration-1000">
                                <UserCircle size={150} />
                            </div>

                            <h3 className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-primary/60 mb-8 border-b border-border/10 pb-4">Account Information</h3>
                            <div className="space-y-8 relative z-10">
                                <div className="flex flex-col gap-2">
                                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-40 uppercase">Email Address</span>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                                            <Mail size={14} />
                                        </div>
                                        <p className="text-sm font-bold truncate">{profile?.email || '••••••••@••••.com'}</p>
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <span className="text-[9px] font-mono font-bold uppercase tracking-widest opacity-40 uppercase">Member Since</span>
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-primary/5 flex items-center justify-center text-primary">
                                            <Calendar size={14} />
                                        </div>
                                        <p className="text-sm font-bold">
                                            {(() => {
                                                if (!profile?.created_at) return '••• ••, ••••';
                                                try {
                                                    const date = new Date(profile.created_at);
                                                    if (isNaN(date.getTime())) return '••• ••, ••••';
                                                    return date.toLocaleDateString('en-US', {
                                                        month: 'long',
                                                        day: 'numeric',
                                                        year: 'numeric'
                                                    });
                                                } catch (e) {
                                                    return '••• ••, ••••';
                                                }
                                            })()}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Button
                            variant="destructive"
                            onClick={handleSignOut}
                            className="w-full h-16 rounded-2xl font-mono font-bold uppercase tracking-[0.3em] text-[10px] gap-3 luxury-shadow hover:scale-[1.02] transition-all bg-red-950 border border-red-900/40 text-red-500"
                        >
                            <LogOut size={16} />
                            Logout
                        </Button>
                    </div>

                    {/* Profile Settings Console */}
                    <div className="lg:col-span-8 space-y-8 animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-300 fill-mode-both">
                        <AnimatePresence mode="wait">
                            {successMessage && (
                                <motion.div
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    className="p-6 rounded-2xl bg-green-500/5 border border-green-500/20 text-green-500 flex items-center gap-4 font-mono font-bold text-xs luxury-shadow"
                                >
                                    <CheckCircle2 size={18} />
                                    {successMessage}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <section className="glass-morphism rounded-[3rem] p-10 md:p-14 luxury-shadow border-border/40 relative">
                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-12 gap-8">
                                <div className="space-y-2">
                                    <h2 className="text-3xl md:text-4xl font-serif font-bold tracking-tight">Profile Settings</h2>
                                    <p className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-40">User ID: NB-{profile?.id?.slice(0, 12)}</p>
                                </div>
                                {!editMode ? (
                                    <Button
                                        variant="outline"
                                        onClick={() => setEditMode(true)}
                                        className="h-12 px-8 rounded-xl font-mono font-bold text-[10px] gap-3 uppercase tracking-widest border-border/40 bg-background/50 backdrop-blur-md hover:bg-primary/5 hover:border-primary/20 transition-all luxury-shadow"
                                    >
                                        <Edit2 size={14} />
                                        Edit Profile
                                    </Button>
                                ) : (
                                    <div className="flex gap-3">
                                        <Button
                                            variant="ghost"
                                            onClick={() => {
                                                setEditMode(false);
                                                setDisplayName(profile?.display_name || profile?.name || '');
                                                setBio(profile?.bio || '');
                                            }}
                                            className="h-12 w-12 rounded-xl border border-border/40 hover:bg-red-500/10 hover:text-red-500 transition-all shadow-sm"
                                        >
                                            <X size={18} />
                                        </Button>
                                        <Button
                                            onClick={handleSave}
                                            disabled={loading}
                                            className="h-12 px-10 rounded-xl font-mono font-bold text-[10px] gap-3 uppercase tracking-widest bg-primary text-primary-foreground hover:bg-primary/90 transition-all shadow-lg shadow-primary/20"
                                        >
                                            {loading ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={14} />}
                                            Save Changes
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-12 max-w-2xl">
                                <div className="space-y-4 group">
                                    <label className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-muted-foreground group-focus-within:text-primary transition-colors pl-1">
                                        Display Name
                                    </label>
                                    <div className="relative">
                                        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary/30 group-focus-within:text-primary transition-colors">
                                            <User size={18} strokeWidth={2} />
                                        </div>
                                        {editMode ? (
                                            <Input
                                                value={displayName}
                                                onChange={(e) => setDisplayName(e.target.value)}
                                                className="h-16 pl-14 rounded-2xl font-bold bg-muted/20 border-border/40 focus:bg-background focus:ring-primary/20 transition-all font-serif text-lg"
                                                placeholder="Enter your name"
                                            />
                                        ) : (
                                            <div className="h-16 pl-14 pr-6 bg-primary/5 rounded-2xl flex items-center font-serif font-bold text-xl text-foreground border border-transparent luxury-shadow">
                                                {profile?.display_name || profile?.name || 'User'}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-4 group">
                                    <label className="text-[10px] font-mono font-black uppercase tracking-[0.4em] text-muted-foreground group-focus-within:text-primary transition-colors pl-1">
                                        Personal Bio
                                    </label>
                                    <div className="relative">
                                        {editMode ? (
                                            <>
                                                <div className="absolute left-5 top-5 text-primary/30 group-focus-within:text-primary transition-colors">
                                                    <FileText size={18} strokeWidth={2} />
                                                </div>
                                                <Textarea
                                                    value={bio}
                                                    onChange={(e: any) => setBio(e.target.value)}
                                                    className="min-h-[160px] pl-14 pt-5 rounded-2xl font-inter text-sm leading-relaxed bg-muted/20 border-border/40 focus:bg-background focus:ring-primary/20 transition-all resize-none"
                                                    placeholder="Tell us about yourself..."
                                                />
                                            </>
                                        ) : (
                                            <div className="min-h-[140px] p-8 bg-muted/5 rounded-[2rem] font-inter text-sm leading-relaxed text-foreground/70 border border-dashed border-border/60 relative overflow-hidden">
                                                <div className="relative z-10 italic">
                                                    {profile?.bio || 'No bio defined for this user. Edit profile to add one.'}
                                                </div>
                                                <div className="absolute bottom-0 right-0 p-6 opacity-[0.03]">
                                                    <FileText size={80} />
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Architectural Footer Decor */}
                            <div className="mt-16 pt-8 border-t border-border/10 flex justify-between items-center opacity-30">
                                <span className="text-[8px] font-mono font-bold tracking-[0.4em] uppercase">Profile Settings v4.0.2</span>
                                <div className="flex gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/30"></div>
                                    <div className="w-1.5 h-1.5 rounded-full bg-primary/60"></div>
                                    <div className="w-10 h-1 rounded-full bg-primary/80"></div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
