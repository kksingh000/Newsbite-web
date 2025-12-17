import axios from 'axios';
import { getCookie } from 'cookies-next';

const API_URL = 'http://localhost:3001/api'; // Hardcoded for debugging
console.log('[API Config] Using Base URL:', API_URL);

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    withCredentials: true,
});

api.interceptors.request.use((config) => {
    // Try to get token from cookies (client-side)
    const token = getCookie('token');
    if (token) {
        console.log('[API Interceptor] Attaching token from cookie');
        config.headers.Authorization = `Bearer ${token}`;
    } else {
        console.warn('[API Interceptor] No token found in cookies');
    }
    return config;
});

export const fetcher = (url: string) => api.get(url).then((res) => res.data);
