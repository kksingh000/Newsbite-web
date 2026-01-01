import axios from 'axios';
import { getCookie } from 'cookies-next';

const getBaseUrl = () => {
    // 1. Browser Client: Use relative path to avoid CORS. 
    // This allows the browser to request the current domain, which Nginx proxies to the backend.
    if (typeof window !== 'undefined') {
        return '/api';
    }

    // 2. Server Side: Needs a full URL because it's not running in a browser.
    // Use the Env variable or default to localhost.
    return process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
};

const API_URL = getBaseUrl();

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
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const { config, response } = error;

        // Handle 429 Too Many Requests with exponential backoff
        if (response?.status === 429 && !config._retry) {
            config._retry = true;
            const retryCount = config._retryCount || 0;

            if (retryCount < 3) {
                config._retryCount = retryCount + 1;
                // Default to 1s, 2s, 4s backoff or use Retry-After header
                const delay = (response.headers['retry-after'] ? parseInt(response.headers['retry-after']) * 1000 : 0) || Math.pow(2, retryCount) * 1000;

                await new Promise(resolve => setTimeout(resolve, delay));
                return api(config);
            }
        }

        // Handle global errors here
        // Check custom config property 'suppressError'
        if ((config as any)?.suppressError) {
            return Promise.reject(error);
        }

        console.error('[API Error]', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const fetcher = (url: string) => api.get(url).then((res) => res.data);
