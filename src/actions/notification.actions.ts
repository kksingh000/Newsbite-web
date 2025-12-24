'use server';

import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://16.170.140.111/api';

export async function registerPushTokenAction(token: string, platform: 'web' | 'ios' | 'android' = 'web') {
    try {
        const cookieStore = await cookies();
        const authToken = cookieStore.get('token')?.value;

        if (!authToken) {
            throw new Error('Not authenticated');
        }

        const res = await fetch(`${API_URL}/notifications/register-push-token`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${authToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ token, platform }),
        });

        if (!res.ok) {
            const data = await res.json();
            throw new Error(data.error || 'Failed to register push token');
        }

        return { success: true };
    } catch (error: any) {
        console.error('Register Push Token Action Error:', error);
        return { success: false, error: error.message };
    }
}
