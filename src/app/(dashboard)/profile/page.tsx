'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getProfileAction, updateProfileAction } from '@/actions/profile.actions';
import { logoutAction } from '@/actions/auth.actions';

export default function ProfilePage() {
    const router = useRouter();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [editMode, setEditMode] = useState(false);
    const [displayName, setDisplayName] = useState('');
    const [error, setError] = useState<string | null>(null);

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
            setDisplayName(data.display_name || '');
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
        } catch (err: any) {
            setError('Failed to update profile');
        } finally {
            setLoading(false);
        }
    };

    const handleSignOut = async () => {
        await logoutAction();
    };

    if (loading && !profile) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-off-white dark:bg-near-black">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (error && !profile) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-off-white dark:bg-near-black">
                <p className="text-red-500">{error}</p>
            </div>
        );
    }

    if (!profile) return null;

    return (
        <div className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md mx-auto bg-card text-card-foreground rounded-xl shadow-md overflow-hidden md:max-w-2xl transition-opacity duration-300 border border-border">
                <div className="p-8">
                    <div className="flex items-center justify-between">
                        <h1 className="text-2xl font-heading font-bold">Your Profile</h1>
                        <button
                            onClick={handleSignOut}
                            className="text-sm font-sans text-destructive hover:text-destructive/80 transition-colors"
                        >
                            Sign Out
                        </button>
                    </div>

                    <div className="mt-6">
                        {profile?.avatar_url && (
                            <div className="flex justify-center mb-6">
                                <img
                                    src={profile.avatar_url}
                                    alt="Profile"
                                    className="h-24 w-24 rounded-full object-cover"
                                />
                            </div>
                        )}

                        {editMode ? (
                            <div className="space-y-4">
                                <div>
                                    <label htmlFor="displayName" className="block text-sm font-sans font-medium text-foreground">
                                        Display Name
                                    </label>
                                    <input
                                        id="displayName"
                                        type="text"
                                        value={displayName}
                                        onChange={(e) => setDisplayName(e.target.value)}
                                        className="mt-1 block w-full px-3 py-2 border border-input rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary text-foreground bg-background"
                                    />
                                </div>

                                <div className="flex space-x-2">
                                    <button
                                        onClick={handleSave}
                                        disabled={loading}
                                        className="px-4 py-2 bg-primary text-primary-foreground font-fredoka rounded-md hover:bg-primary/90 transition-transform duration-200 hover:scale-105"
                                    >
                                        {loading ? 'Saving...' : 'Save Changes'}
                                    </button>
                                    <button
                                        onClick={() => {
                                            setEditMode(false);
                                            setDisplayName(profile?.display_name || '');
                                            setError(null);
                                        }}
                                        className="px-4 py-2 border border-input text-foreground hover:bg-secondary hover:text-secondary-foreground font-fredoka rounded-md transition-transform duration-200 hover:scale-105"
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <div>
                                    <h2 className="text-lg font-heading font-bold text-foreground">Information</h2>
                                    <div className="mt-2">
                                        <p className="text-sm font-sans text-muted-foreground">
                                            Email: {profile.email}
                                        </p>
                                        <p className="text-sm font-sans text-muted-foreground">
                                            Display Name: {profile?.display_name || 'Not set'}
                                        </p>
                                        {profile?.updated_at && (
                                            <p className="text-sm font-sans text-muted-foreground">
                                                Last updated: {new Date(profile.updated_at).toLocaleString()}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <button
                                    onClick={() => setEditMode(true)}
                                    className="px-4 py-2 bg-primary text-primary-foreground font-fredoka rounded-md hover:bg-primary/90 transition-transform duration-200 hover:scale-105"
                                >
                                    Edit Profile
                                </button>
                            </div>
                        )}

                        {error && editMode && (
                            <div className="mt-4 p-3 bg-muted border-l-4 border-destructive">
                                <p className="text-sm font-sans text-destructive">{error}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
