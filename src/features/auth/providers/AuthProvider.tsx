import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../../../services/supabase/client';
import { Profile } from '../../../types/common';
import { API_CONFIG } from '../../../constants/config';

interface AuthContextType {
  user: any | null;
  profile: Profile | null;
  session: any | null;
  isLoading: boolean;
  signIn: (email: string, pass: string) => Promise<{ error?: string }>;
  signUp: (email: string, pass: string, displayName: string) => Promise<{ error?: string }>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Demo profile fallback for testing when no Supabase project is connected yet
const DEMO_USER = {
  id: 'usr-1111-2222-3333-4444',
  email: 'alex@twohearts.love',
};

const DEMO_PROFILE: Profile = {
  id: 'usr-1111-2222-3333-4444',
  user_id: 'usr-1111-2222-3333-4444',
  display_name: 'Alex',
  nickname: 'Sweetheart',
  avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
  birthday: '1998-05-14',
  anniversary: '2022-10-15',
  created_at: new Date().toISOString(),
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isDemo = !API_CONFIG.supabaseUrl || API_CONFIG.supabaseUrl.includes('demo.supabase.co');

  useEffect(() => {
    if (isDemo) {
      // Default to demo authenticated state for immediate preview
      setUser(DEMO_USER);
      setProfile(DEMO_PROFILE);
      setSession({ access_token: 'demo-token', user: DEMO_USER });
      setIsLoading(false);
      return;
    }

    // Live Supabase Auth setup
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setIsLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        fetchProfile(session.user.id);
      } else {
        setProfile(null);
        setIsLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [isDemo]);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (!error && data) {
        setProfile(data as Profile);
      }
    } catch {
      // Fallback
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async (email: string, pass: string) => {
    if (isDemo) {
      setUser(DEMO_USER);
      setProfile(DEMO_PROFILE);
      return {};
    }
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password: pass,
    });
    return { error: error?.message };
  };

  const signUp = async (email: string, pass: string, displayName: string) => {
    if (isDemo) {
      const newProfile: Profile = {
        ...DEMO_PROFILE,
        display_name: displayName,
      };
      setUser(DEMO_USER);
      setProfile(newProfile);
      return {};
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password: pass,
      options: { data: { display_name: displayName } },
    });
    if (error) return { error: error.message };

    if (data.user) {
      await supabase.from('profiles').insert({
        id: data.user.id,
        display_name: displayName,
      });
    }
    return {};
  };

  const signOut = async () => {
    if (isDemo) {
      setUser(null);
      setProfile(null);
      setSession(null);
      return;
    }
    await supabase.auth.signOut();
  };

  const updateProfile = async (updates: Partial<Profile>) => {
    if (isDemo) {
      setProfile(prev => (prev ? { ...prev, ...updates } : null));
      return;
    }
    if (!user) return;
    const { error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', user.id);

    if (!error) {
      setProfile(prev => (prev ? { ...prev, ...updates } : null));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session,
        isLoading,
        signIn,
        signUp,
        signOut,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
