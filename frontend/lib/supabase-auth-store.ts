import { create } from 'zustand';
import { createClient } from './supabase-client';

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  status: 'online' | 'idle' | 'dnd' | 'offline';
}

interface SupabaseAuthStore {
  user: User | null;
  isLoading: boolean;
  error: string | null;
  signUp: (email: string, password: string, username: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  checkUser: () => Promise<void>;
}

export const useSupabaseAuth = create<SupabaseAuthStore>((set) => ({
  user: null,
  isLoading: false,
  error: null,

  signUp: async (email: string, password: string, username: string) => {
    set({ isLoading: true, error: null });
    try {
      const supabase = createClient();
      
      // Sign up user
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { username },
        },
      });

      if (authError) throw authError;

      // Create user profile in database
      if (data.user) {
        const { error: dbError } = await supabase
          .from('profiles')
          .insert({
            id: data.user.id,
            email,
            username,
            status: 'offline',
          });

        if (dbError) throw dbError;

        set({
          user: {
            id: data.user.id,
            email,
            username,
            status: 'offline',
          },
        });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Sign up failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  signIn: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const supabase = createClient();

      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      if (data.user) {
        // Get user profile
        const { data: profile, error: profileError } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', data.user.id)
          .single();

        if (profileError) throw profileError;

        set({
          user: {
            id: profile.id,
            email: profile.email,
            username: profile.username,
            avatar: profile.avatar,
            status: profile.status,
          },
        });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Sign in failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  signOut: async () => {
    set({ isLoading: true, error: null });
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      set({ user: null });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : 'Sign out failed' });
    } finally {
      set({ isLoading: false });
    }
  },

  checkUser: async () => {
    set({ isLoading: true });
    try {
      const supabase = createClient();
      const { data: { user }, error } = await supabase.auth.getUser();

      if (error) throw error;

      if (user) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', user.id)
          .single();

        if (profile) {
          set({
            user: {
              id: profile.id,
              email: profile.email,
              username: profile.username,
              avatar: profile.avatar,
              status: profile.status,
            },
          });
        }
      }
    } catch (error) {
      console.error('Check user error:', error);
    } finally {
      set({ isLoading: false });
    }
  },
}));
