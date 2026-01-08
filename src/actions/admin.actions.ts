'use server';

import { cookies } from 'next/headers';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

async function getAuthHeaders() {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    return {
        'Content-Type': 'application/json',
        'Authorization': token ? `Bearer ${token}` : '',
    };
}

export interface DashboardData {
    counts: {
        users: number;
        news: number;
        articles: number;
        categories: number;
        polls: number;
    };
    recentActivity: Array<{
        id: string;
        title: string;
        type: 'news' | 'article' | 'poll';
        created_at: string;
        category?: string;
    }>;
    systemStatus: string;
}

type DashboardResponse =
    | { success: true; data: DashboardData }
    | { success: false; error: string };

export async function getDashboardStatsAction(): Promise<DashboardResponse> {
    const headers = await getAuthHeaders();
    try {
        const res = await fetch(`${API_URL}/dashboard`, { headers, cache: 'no-store' });

        if (!res.ok) {
            throw new Error(`API error: ${res.status}`);
        }

        const data = await res.json();

        return {
            success: true,
            data
        };
    } catch (error: any) {
        return { success: false, error: 'Failed to fetch dashboard data: ' + error.message };
    }
}
