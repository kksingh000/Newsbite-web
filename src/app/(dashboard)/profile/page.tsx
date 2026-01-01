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

export default function ProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [displayName, setDisplayName] = useState('');
    const [bio, setBio] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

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
        <div className="min-h-screen bg-background text-foreground selection:bg-accent selection:text-accent-foreground">
            {/* Immersive Profile Hero - Login Style Reveal */}
            <div className="relative h-64 lg:h-80 w-full overflow-hidden bg-neutral-950">
                {/* Background Decorative Text */}
                <div className="absolute inset-0 flex items-center justify-center select-none pointer-events-none opacity-20 overflow-hidden">
                    <span className="text-[20rem] font-black text-white leading-none tracking-tighter translate-y-12">
                        IDENTITY
                    </span>
                </div>

                {/* Cover Image with Luminosity Blending */}
                <Image
                    src="/newsbite-banner.jpeg"
                    alt=""
                    fill
                    className="object-cover opacity-30 mix-blend-luminosity grayscale scale-105"
                    priority
                    sizes="100vw"
                />

                {/* Gradient Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-black/20 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-background/40" />

                {/* Floating Elements / Accents */}
                <div className="absolute top-8 right-10 flex flex-col items-end">
                    <span className="px-4 py-1.5 text-xs font-black uppercase tracking-widest rounded-full bg-accent/20 text-accent border border-accent/30 backdrop-blur-md mb-4">
                        Exclusive Access
                    </span>
                    <div className="flex items-center gap-6 text-white/40 font-bold text-[10px] tracking-[0.3em] uppercase">
                        <span>Trusted Globally</span>
                        <div className="w-1 h-1 rounded-full bg-accent" />
                        <span>Verified Account</span>
                    </div>
                </div>

                {/* Brand Logo Watermark */}
                <div className="absolute top-8 left-8 flex items-center gap-2 opacity-50 contrast-125">
                    <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
                        <span className="text-black font-heading font-black text-lg">N</span>
                    </div>
                    <span className="text-xl font-heading font-black tracking-tighter text-white">
                        NEWS<span className="text-accent/80">BITE</span>
                    </span>
                </div>
            </div>

            {/* Profile Avatar Section - Re-aligned simplified */}
            <div className="max-w-6xl mx-auto px-6 -translate-y-16 relative z-20">
                <div className="flex flex-col md:flex-row items-center md:items-end gap-6">
                    <div className="relative group">
                        <div className="absolute -inset-1 bg-gradient-to-r from-accent to-red-600 rounded-[2.5rem] blur opacity-25" />
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept="image/*"
                            onChange={handleFileChange}
                        />
                        <Avatar className="h-40 w-40 rounded-[2.2rem] border-8 border-background shadow-xl relative bg-muted ring-1 ring-border/50">
                            {profile?.avatar_url && <AvatarImage src={getImageUrl(profile.avatar_url)} className="object-cover" />}
                            <AvatarFallback className="bg-accent/10 text-accent text-5xl font-black">
                                {profile?.name?.[0] || profile?.email?.[0] || <UserCircle size={60} />}
                            </AvatarFallback>
                        </Avatar>
                        <button
                            onClick={() => fileInputRef.current?.click()}
                            disabled={uploading || dataLoading}
                            className="absolute bottom-2 right-2 p-3 bg-accent text-accent-foreground rounded-2xl shadow-lg hover:scale-105 active:scale-95 transition-all opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 cursor-pointer disabled:opacity-50"
                        >
                            {uploading ? (
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            ) : (
                                <Camera size={18} strokeWidth={2.5} />
                            )}
                        </button>
                    </div>

                    <div className="mb-2 text-center md:text-left">
                        {dataLoading ? (
                            <div className="h-10 w-48 bg-muted animate-pulse rounded-lg mb-2" />
                        ) : (
                            <h1 className="text-4xl font-heading font-black tracking-tighter mb-2">
                                {profile?.display_name || profile?.name}
                            </h1>
                        )}
                        <div className="flex items-center justify-center md:justify-start gap-2">
                            <div className="px-3 py-1 rounded-full bg-accent text-accent-foreground font-black text-[9px] tracking-widest uppercase flex items-center gap-1.5 border border-white/10 shadow-lg shadow-accent/20">
                                <ShieldCheck size={12} strokeWidth={3} />
                                {profile?.role || 'Member'}
                            </div>
                            <div className="px-3 py-1 rounded-full bg-muted/50 text-muted-foreground font-black text-[9px] tracking-widest uppercase border border-border/50">
                                Verified
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <main className="max-w-6xl mx-auto px-6 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    {/* Account Snapshot */}
                    <div className="space-y-6 text-left">
                        <section className="bg-card border border-border/60 rounded-3xl p-6 shadow-sm">
                            <h3 className="text-[10px] font-black uppercase tracking-[0.25em] text-muted-foreground mb-6">Account Meta</h3>
                            <div className="space-y-5">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-accent">
                                        <Mail size={18} />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Email Address</p>
                                        <p className="text-sm font-bold truncate">{profile?.email || '••••••••@••••.com'}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center text-accent">
                                        <Calendar size={18} />
                                    </div>
                                    <div>
                                        <p className="text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">Joined NewsBite</p>
                                        <p className="text-sm font-bold">
                                            {profile?.created_at ? new Date(profile.created_at).toLocaleDateString('en-US', {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            }) : '••• ••, ••••'}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </section>

                        <Button
                            variant="destructive"
                            onClick={handleSignOut}
                            className="w-full h-14 rounded-2xl font-black uppercase tracking-widest text-[10px] gap-2 shadow-lg shadow-destructive/5 hover:shadow-destructive/15 transition-all text-white"
                        >
                            <LogOut size={16} />
                            Terminate Session
                        </Button>
                    </div>

                    {/* Personalization Console */}
                    <div className="lg:col-span-2 space-y-6 text-left">
                        <AnimatePresence mode="wait">
                            {successMessage && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="p-4 rounded-2xl bg-green-500/10 border border-green-500/20 text-green-600 flex items-center gap-3 font-bold text-xs"
                                >
                                    <CheckCircle2 size={16} />
                                    {successMessage}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <section className="bg-card border border-border/60 rounded-[2rem] p-8 md:p-10 shadow-sm relative overflow-hidden group/card">
                            <div className="absolute top-0 right-0 p-8 opacity-[0.02] group-hover/card:scale-110 transition-transform duration-1000">
                                <UserCircle size={160} />
                            </div>

                            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4 relative z-10">
                                <div>
                                    <h2 className="text-2xl font-heading font-black tracking-tighter">Profile Console</h2>
                                    <p className="text-xs font-medium text-muted-foreground">Modify your identity within the ecosystem.</p>
                                </div>
                                {!editMode ? (
                                    <Button
                                        variant="outline"
                                        onClick={() => setEditMode(true)}
                                        className="rounded-xl h-10 px-5 font-bold text-[11px] gap-2 uppercase tracking-widest border-2"
                                    >
                                        <Edit2 size={14} />
                                        Edit
                                    </Button>
                                ) : (
                                    <div className="flex gap-2">
                                        <Button
                                            variant="ghost"
                                            onClick={() => {
                                                setEditMode(false);
                                                setDisplayName(profile?.display_name || profile?.name || '');
                                                setBio(profile?.bio || '');
                                            }}
                                            className="rounded-xl h-10 w-10 p-0 border-2"
                                        >
                                            <X size={16} />
                                        </Button>
                                        <Button
                                            onClick={handleSave}
                                            disabled={loading}
                                            className="bg-accent text-accent-foreground hover:bg-accent/90 rounded-xl h-10 px-6 font-bold text-[11px] gap-2 uppercase tracking-widest shadow-lg shadow-accent/10"
                                        >
                                            {loading ? <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save size={14} />}
                                            Save
                                        </Button>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-8 relative z-10">
                                <div className="space-y-3 group">
                                    <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-focus-within:text-accent transition-colors ml-1">
                                        Identity Moniker
                                    </label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                                        {editMode ? (
                                            <Input
                                                value={displayName}
                                                onChange={(e) => setDisplayName(e.target.value)}
                                                className="h-14 pl-12 rounded-2xl font-bold bg-muted/40 border-2 border-transparent focus:border-accent/30 focus:bg-background transition-all"
                                                placeholder="Moniker"
                                            />
                                        ) : (
                                            <div className="h-14 pl-12 pr-4 bg-muted/20 rounded-2xl flex items-center font-bold text-foreground overflow-hidden whitespace-nowrap text-ellipsis border-2 border-transparent">
                                                {profile?.display_name || profile?.name || 'Loading...'}
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-3 group text-left">
                                    <div className="flex items-center justify-between ml-1">
                                        <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground group-focus-within:text-accent transition-colors">
                                            Biography Narrative
                                        </label>
                                    </div>
                                    <div className="relative">
                                        {editMode ? (
                                            <>
                                                <FileText className="absolute left-4 top-4 text-muted-foreground group-focus-within:text-accent transition-colors" size={18} />
                                                <Textarea
                                                    value={bio}
                                                    onChange={(e: any) => setBio(e.target.value)}
                                                    className="min-h-[120px] pl-12 pt-4 rounded-2xl font-medium text-sm leading-relaxed bg-muted/40 border-2 border-transparent focus:border-accent/30 focus:bg-background transition-all resize-none"
                                                    placeholder="Tell your story..."
                                                />
                                            </>
                                        ) : (
                                            <div className="min-h-[100px] p-6 bg-muted/10 rounded-2xl font-medium text-xs leading-relaxed text-muted-foreground/80 border-2 border-dashed border-border/40">
                                                {profile?.bio || <span className="text-muted-foreground/50 italic">No biography provided yet.</span>}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </div>
    );
}
