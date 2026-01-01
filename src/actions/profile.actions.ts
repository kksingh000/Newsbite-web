'use server';

import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://16.170.140.111/api';

async function getAuthHeaders() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
    };
}

type ProfileResponse =
    | { success: true; data: any }
    | { success: false; error: string; status?: number };

export async function getProfileAction(): Promise<ProfileResponse> {
    const headers = await getAuthHeaders();
    try {
        const res = await fetch(`${API_URL}/auth/profile`, {
            method: 'GET',
            headers,
        });

        if (!res.ok) {
            if (res.status === 401 || res.status === 403) return { success: false, error: 'Unauthorized', status: res.status };
            return { success: false, error: 'Failed to fetch profile' };
        }

        const data = await res.json();
        return { success: true, data };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function updateProfileAction(data: { display_name?: string; bio?: string; avatar_url?: string }): Promise<ProfileResponse> {
    const headers = await getAuthHeaders();
    try {
        const res = await fetch(`${API_URL}/auth/profile`, {
            method: 'PUT',
            headers,
            body: JSON.stringify(data),
        });

        if (!res.ok) {
            const errorData = await res.json();
            return { success: false, error: errorData.error || 'Failed to update profile' };
        }

        const resData = await res.json();
        return { success: true, data: resData };
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}

export async function uploadProfileImageAction(formData: FormData): Promise<ProfileResponse> {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;

    try {
        const res = await fetch(`${API_URL}/storage/upload`, {
            method: 'POST',
            headers: {
                'Authorization': token ? `Bearer ${token}` : '',
                // Content-Type is intentionally omitted to let fetch set the boundary
            },
            body: formData,
        });

        if (!res.ok) {
            const text = await res.text();
            return { success: false, error: `Upload failed: ${text}` };
        }

        const data = await res.json();
        return { success: true, data }; // data should contain { key, url }
    } catch (error: any) {
        return { success: false, error: error.message };
    }
}
