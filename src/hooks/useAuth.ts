import useSWR from 'swr';
import { useRouter } from 'next/navigation';
import { loginAction, signupAction, logoutAction, getUserAction, googleLoginAction } from '@/actions/auth.actions';
import { User } from '@/types/user';

export function useAuth() {
    const router = useRouter();

    // Use getUserAction as the fetcher for SWR
    const { data: user, error, mutate, isLoading } = useSWR('/auth/me', getUserAction, {
        shouldRetryOnError: false,
        revalidateOnFocus: true, // Security: check session when user returns
        dedupingInterval: 60000, // 1 min dedupe is fine
        keepPreviousData: true, // Keep user data while revalidating
    });

    const isLoggedIn = !!user;

    const login = async (credentials: any) => {
        const res = await loginAction(credentials);
        if (res.success) {
            await mutate(res.user);
            return res.user;
        }
        throw new Error(res.error);
    };

    const googleLogin = async (idToken: string) => {
        const res = await googleLoginAction(idToken);
        if (res.success) {
            await mutate(res.user);
            return res.user;
        }
        throw new Error(res.error);
    };

    const register = async (data: any) => {
        const res = await signupAction(data);
        if (res.success) {
            await mutate(res.user);
            return res.user;
        }
        throw new Error(res.error);
    };

    const logout = async () => {
        await logoutAction(); // This performs redirect on server, but we can also handle client state
        await mutate(null);
    };

    return {
        user: user as User, // Cast if needed
        isLoggedIn,
        isLoading,
        login,
        googleLogin,
        register,
        logout,
        mutate
    };
}
