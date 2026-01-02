import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface UIState {
    viewMode: 'grid' | 'list';
    sidebarOpen: boolean;
    theme: 'light' | 'dark' | 'system';
    setViewMode: (mode: 'grid' | 'list') => void;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    setTheme: (theme: 'light' | 'dark' | 'system') => void;
}

export const useUIStore = create<UIState>()(
    persist(
        (set) => ({
            viewMode: 'grid',
            sidebarOpen: true,
            theme: 'system',
            setViewMode: (mode) => set({ viewMode: mode }),
            toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
            setSidebarOpen: (open) => set({ sidebarOpen: open }),
            setTheme: (theme) => set({ theme }),
        }),
        {
            name: 'newsbite-ui-storage',
            // partialize: (state) => ({ viewMode: state.viewMode, theme: state.theme }), // Optional: persist only specific fields
        }
    )
);
