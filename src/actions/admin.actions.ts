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

type DashboardResponse = 
    | { success: true; data: { news: any[], categories: any[], polls: any[], articles: any[] } }
    | { success: false; error: string };

export async function getDashboardStatsAction(): Promise<DashboardResponse> {
    const headers = await getAuthHeaders();
    try {
        // Fetch all data in parallel from Backend
        const [newsRes, categoriesRes, pollsRes, articlesRes] = await Promise.all([
            fetch(`${API_URL}/news`, { headers }),
            fetch(`${API_URL}/categories`, { headers }),
            fetch(`${API_URL}/polls`, { headers }),
            fetch(`${API_URL}/articles`, { headers }),
        ]);

        // Handle potential failures gracefully (admin dashboard should load partial data if possible)
        const newsData = newsRes.ok ? await newsRes.json() : { data: [] };
        const categoriesData = categoriesRes.ok ? await categoriesRes.json() : [];
        const pollsData = pollsRes.ok ? await pollsRes.json() : [];
        const articlesData = articlesRes.ok ? await articlesRes.json() : { data: [] };

        return {
            success: true,
            data: {
                news: newsData.ids ? [] : (newsData.data || newsData || []), // Handle different response structures
                categories: categoriesData,
                polls: pollsData,
                articles: articlesData.data || articlesData || [],
            }
        };
    } catch (error: any) {
        return { success: false, error: 'Failed to fetch dashboard data: ' + error.message };
    }
}
