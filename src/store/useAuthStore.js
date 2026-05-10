import { create } from "zustand";
import { persist } from "zustand/middleware";

const initialState = {
    user: null,
    isLoading: false,
    error: null,
}

export const useAuthStore = create(persist((set) => ({
    ...initialState,
    setUser: (user) => set({ user }),
    setLoading: (isLoading) => set({ isLoading }),
    setError: (error) => set({ error }),
    reset: () => set(initialState),
}), {
    name: "supbase-auth",
    partialize: (state) => ({
        user: state.user ? {
            id: state.user.user?.id
        } : null
    })
}
));