'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useAuth as useAuthHook } from '@/hooks/useAuth';
import { User } from '@/types/user';

interface AuthContextType {
    user: User | undefined;
    isLoggedIn: boolean;
    isLoading: boolean;
    login: (credentials: any) => Promise<any>; // Replace 'any' with strict LoginType
    googleLogin: (token: string) => Promise<any>;
    register: (data: any) => Promise<any>;    // Replace 'any' with strict RegisterType
    logout: () => Promise<void>;
    mutate: (data?: any, shouldRevalidate?: boolean) => Promise<any>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const auth = useAuthHook();

    // Prevent hydration mismatch by mounting only after client load
    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null; // or a loading spinner
    }

    return (
        <AuthContext.Provider value={auth}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuthContext() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuthContext must be used within an AuthProvider');
    }
    return context;
}
