export interface User {
    id: string;
    email: string;
    name: string;
    role: 'USER' | 'ADMIN';
    avatar_url?: string;
    bio?: string;
    created_at: string;
}
