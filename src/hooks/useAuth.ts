// ============================================
// useAuth Hook
// Authentication state management with Supabase Auth
// ============================================

import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { User, Session, AuthError } from '@supabase/supabase-js';

export interface AuthState {
  user: User | null;
  session: Session | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  error: AuthError | null;
}

export interface SignUpCredentials {
  email: string;
  password: string;
  fullName: string;
  department?: string;
}

/**
 * Hook for managing authentication state and operations.
 * Handles sign in, sign up, sign out, and session management.
 * 
 * @example
 * const { user, signIn, signOut, isLoading } = useAuth();
 * if (!isLoading && !user) return <Navigate to="/login" />;
 */
export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    isLoading: true,
    isAuthenticated: false,
    error: null,
  });

  // Initialize auth state on mount
  useEffect(() => {
    let mounted = true;

    // Get initial session
    supabase.auth.getSession().then(({ data: { session }, error }: { data: { session: Session | null }; error: AuthError | null }) => {
      if (!mounted) return;
      
      if (error) {
        setState(prev => ({
          ...prev,
          isLoading: false,
          error,
        }));
        return;
      }

      setState(prev => ({
        ...prev,
        session,
        user: session?.user ?? null,
        isAuthenticated: !!session?.user,
        isLoading: false,
      }));
    });

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (_event: string, session: Session | null) => {
        if (!mounted) return;
        
        setState(prev => ({
          ...prev,
          session,
          user: session?.user ?? null,
          isAuthenticated: !!session?.user,
          isLoading: false,
        }));
      }
    );

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Sign in with email/password
  const signIn = useCallback(async (email: string, password: string) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setState(prev => ({ ...prev, isLoading: false, error }));
      return { success: false, error };
    }

    setState(prev => ({
      ...prev,
      user: data.user,
      session: data.session,
      isAuthenticated: true,
      isLoading: false,
    }));

    return { success: true, error: null };
  }, []);

  // Sign up new user
  const signUp = useCallback(async (credentials: SignUpCredentials) => {
    setState(prev => ({ ...prev, isLoading: true, error: null }));
    
    const { data, error } = await supabase.auth.signUp({
      email: credentials.email,
      password: credentials.password,
      options: {
        data: {
          full_name: credentials.fullName,
          department: credentials.department,
        },
      },
    });

    if (error) {
      setState(prev => ({ ...prev, isLoading: false, error }));
      return { success: false, error };
    }

    // Create user account record
    if (data.user) {
      await (supabase as any).from('user_accounts').insert({
        auth_user_id: data.user.id,
        email: credentials.email,
        full_name: credentials.fullName,
        role: 'consultant',
        department: credentials.department,
        is_active: true,
      });
    }

    setState(prev => ({
      ...prev,
      user: data.user,
      session: data.session,
      isAuthenticated: !!data.user,
      isLoading: false,
    }));

    return { success: true, error: null };
  }, []);

  // Sign out
  const signOut = useCallback(async () => {
    setState(prev => ({ ...prev, isLoading: true }));
    
    const { error } = await supabase.auth.signOut();

    if (error) {
      setState(prev => ({ ...prev, isLoading: false, error }));
      return { success: false, error };
    }

    setState({
      user: null,
      session: null,
      isLoading: false,
      isAuthenticated: false,
      error: null,
    });

    return { success: true, error: null };
  }, []);

  // Reset password
  const resetPassword = useCallback(async (email: string) => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });
    return { success: !error, error };
  }, []);

  // Update user profile
  const updateProfile = useCallback(async (updates: { fullName?: string; avatarUrl?: string }) => {
    const { data, error } = await supabase.auth.updateUser({
      data: {
        full_name: updates.fullName,
        avatar_url: updates.avatarUrl,
      },
    });

    if (!error && data.user) {
      setState(prev => ({ ...prev, user: data.user }));
    }

    return { success: !error, error };
  }, []);

  return {
    ...state,
    signIn,
    signUp,
    signOut,
    resetPassword,
    updateProfile,
  };
}

export default useAuth;
