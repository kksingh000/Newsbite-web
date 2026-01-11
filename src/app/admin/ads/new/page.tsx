'use client';

import React, { useState, useEffect, ChangeEvent, FormEvent } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, Upload, Loader2, Save } from 'lucide-react';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface AdFormData {
    title: string;
    image_url: string;
    redirect_url: string;
    type: 'banner' | 'fullscreen';
    position: 'feed' | 'bottom_card';
    category: 'commercial' | 'festival';
    is_active: boolean;
}

export default function AdminAdFormPage() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const adId = searchParams.get('id');

    const [formData, setFormData] = useState<AdFormData>({
        title: '',
        image_url: '',
        redirect_url: '',
        type: 'banner',
        position: 'feed',
        category: 'commercial',
        is_active: true
    });

    const [isLoading, setIsLoading] = useState(false);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);

    useEffect(() => {
        if (!adId) return;
        const fetchAd = async () => {
            try {
                // Fetch all (admin) and filter on client or use getById if available
                // Assuming we can re-use the admin all list or fetch, 
                // but better if we had /api/ads/:id. 
                // The frontend service didn't expose getById for admin specifically, 
                // but let's assume standard GET /ads/:id works if we implement it or 
                // we'll filter from the list if needed.
                // Actually, the backend controller 'getById' wasn't explicitly added for Ads yet.
                // Wait, I only added `getAll` and `create/update`.
                // I might need to add `getById` to the backend controller if I didn't.
                // Let's check backend... I think I missed `getById` in the router/controller.
                // For now, I will use /ads/admin/all and find it, fallback to error.
                // Actually, I can rely on the frontend simply passing existing data if I navigated via state? 
                // No, direct link support is better.
                // I'll assume I can fix the backend or it exists.
                // Checking previous steps... 
                // AdsController has: getAll, getAllAdmin, create, update, delete, trackClick, trackImpression.
                // It does NOT have getById.
                // I should probably fix that or just fetch all and find. 
                // Fetching all is fine for admin scale (usually low number of ads).

                const { data } = await api.get('/ads/admin/all');
                const ad = data.find((a: any) => a.id === adId);
                if (ad) {
                    setFormData({
                        title: ad.title,
                        image_url: ad.image_url,
                        redirect_url: ad.redirect_url || '',
                        type: ad.type,
                        position: ad.position || 'feed',
                        category: ad.category || 'commercial',
                        is_active: ad.is_active
                    });
                    setImagePreview(ad.image_url);
                }
            } catch (err) {
                toast.error('Failed to load advertisement details');
                router.push('/admin/ads');
            }
        };
        fetchAd();
    }, [adId, router]);

    const uploadImage = async (file: File): Promise<string> => {
        const formData = new FormData();
        formData.append('file', file);
        const { data } = await api.post("/storage/upload", formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return data.url;
    };

    const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/gif'].includes(file.type)) {
            toast.error('Invalid image type');
            return;
        }
        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image too large (max 5MB)');
            return;
        }

        setImageFile(file);
        setUploadProgress(0);
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result as string);
            setUploadProgress(50); // Fake progress until save
        };
        reader.readAsDataURL(file);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            let finalImageUrl = formData.image_url;
            if (imageFile) {
                finalImageUrl = await uploadImage(imageFile);
            }

            if (!finalImageUrl) {
                throw new Error('Image is required');
            }

            const payload = {
                ...formData,
                image_url: finalImageUrl,
                // Ensure correct types
                position: formData.position || 'feed'
            };

            if (adId) {
                await api.patch(`/ads/${adId}`, payload);
                toast.success('Campaign updated successfully');
            } else {
                await api.post('/ads', payload);
                toast.success('Campaign launched successfully');
            }

            setTimeout(() => router.push('/admin/ads'), 1000);
        } catch (err: any) {
            toast.error(err.response?.data?.error || err.message || 'Operation failed');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="space-y-6 max-w-4xl mx-auto pb-10">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-heading font-black tracking-tight">
                        {adId ? 'Edit Campaign' : 'New Campaign'}
                    </h1>
                    <p className="text-muted-foreground mt-1 font-medium">
                        {adId ? 'Update campaign details and creatives' : 'Launch a new advertisement campaign'}
                    </p>
                </div>
                <Button
                    variant="outline"
                    onClick={() => router.push('/admin/ads')}
                    className="flex items-center gap-2 rounded-xl font-bold"
                >
                    <ArrowLeft size={16} /> Cancel
                </Button>
            </div>

            <Card className="rounded-[2rem] border-border/50 shadow-xl overflow-hidden">
                <CardHeader className="bg-muted/30 border-b border-border/50 p-8">
                    <CardTitle className="text-xl font-black">Creative & Configuration</CardTitle>
                    <CardDescription className="font-bold text-xs uppercase tracking-widest">
                        Define how your ad looks and behaves
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8 space-y-8">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Title */}
                        <div className="space-y-2">
                            <Label className="font-bold">Campaign Title</Label>
                            <Input
                                placeholder="e.g. Summer Sale 2024"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                required
                                className="h-12 rounded-xl"
                            />
                        </div>

                        {/* Image Upload */}
                        <div className="space-y-4">
                            <Label className="font-bold">Creative Asset (Image)</Label>
                            <div className="border-2 border-dashed border-border rounded-2xl p-6 text-center hover:bg-muted/50 transition-colors cursor-pointer relative overflow-hidden group">
                                <input
                                    type="file"
                                    onChange={handleImageChange}
                                    accept="image/*"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                />
                                {imagePreview ? (
                                    <div className="relative h-64 w-full">
                                        <img src={imagePreview} alt="Preview" className="w-full h-full object-contain rounded-xl" />
                                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <p className="text-white font-bold flex items-center gap-2"><Upload size={20} /> Change Image</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="py-12 flex flex-col items-center">
                                        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mb-4 text-accent">
                                            <Upload size={32} />
                                        </div>
                                        <p className="font-bold text-foreground">Click to upload or drag and drop</p>
                                        <p className="text-sm text-muted-foreground mt-1">SVG, PNG, JPG or GIF (max 5MB)</p>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* URL & Config */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <Label className="font-bold">Redirect URL</Label>
                                <Input
                                    placeholder="https://example.com/promo"
                                    value={formData.redirect_url}
                                    onChange={(e) => setFormData({ ...formData, redirect_url: e.target.value })}
                                    className="h-12 rounded-xl"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label className="font-bold">Ad Format</Label>
                                <Select
                                    value={formData.type}
                                    onValueChange={(val: any) => setFormData({ ...formData, type: val })}
                                >
                                    <SelectTrigger className="h-12 rounded-xl">
                                        <SelectValue placeholder="Select Type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="banner">Banner (News Card Bottom)</SelectItem>
                                        <SelectItem value="fullscreen">Fullscreen (Interstitial)</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>

                            <div className="space-y-2">
                                <Label className="font-bold">Campaign Category</Label>
                                <Select
                                    value={formData.category}
                                    onValueChange={(val: any) => setFormData({ ...formData, category: val })}
                                >
                                    <SelectTrigger className="h-12 rounded-xl">
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="commercial">Commercial (Sponsored)</SelectItem>
                                        <SelectItem value="festival">Festival / Celebration</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        {/* Submit */}
                        <div className="pt-6 border-t border-border/50 flex justify-end">
                            <Button
                                type="submit"
                                disabled={isLoading}
                                className="h-14 px-8 rounded-2xl font-black uppercase tracking-widest text-sm shadow-xl shadow-primary/20"
                            >
                                {isLoading ? (
                                    <><Loader2 className="animate-spin mr-2" size={18} /> Processing...</>
                                ) : (
                                    <><Save className="mr-2" size={18} /> {adId ? 'Update Campaign' : 'Launch Campaign'}</>
                                )}
                            </Button>
                        </div>

                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
