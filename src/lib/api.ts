import axios from 'axios';
import { getCookie } from 'cookies-next';

// Use environment variable or fallback to localhost
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://16.170.140.111/api';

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
        console.error('[API Error]', error.response?.data || error.message);
        return Promise.reject(error);
    }
);

export const fetcher = (url: string) => api.get(url).then((res) => res.data);
