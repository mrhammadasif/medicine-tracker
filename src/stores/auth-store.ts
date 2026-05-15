import { create } from "zustand";
import { Session, User } from "@supabase/supabase-js";

interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAuthenticated: boolean;

  // Actions — implement business logic in Phase 2
  setSession: (session: Session | null) => void;
  setLoading: (loading: boolean) => void;
  signInWithPhone: (phone: string, password: string) => Promise<void>;
  signUp: (phone: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  session: null,
  isLoading: true,
  isAuthenticated: false,

  setSession: (session) =>
    set({
      session,
      user: session?.user ?? null,
      isAuthenticated: !!session?.user,
      isLoading: false,
    }),

  setLoading: (isLoading) => set({ isLoading }),

  // Placeholder actions — to be implemented with Supabase calls
  signInWithPhone: async (_phone, _password) => {
    // TODO: Implement supabase.auth.signInWithPassword({ phone, password })
  },

  signUp: async (_phone, _password) => {
    // TODO: Implement supabase.auth.signUp({ phone, password })
  },

  signOut: async () => {
    // TODO: Implement supabase.auth.signOut()
    set({ user: null, session: null, isAuthenticated: false });
  },
}));
