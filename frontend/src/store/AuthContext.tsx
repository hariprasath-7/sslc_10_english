import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import type { UserProfile } from '../lib/types';
import { uid } from '../lib/utils';

const USER_KEY = 'magizh_english_user_v1';

const AVATAR_COLORS = ['#B08D57', '#7F8C6A', '#8A6D7C', '#5E8A96', '#9B6B5A', '#6E7FA3'];

interface AuthContextValue {
  user: UserProfile | null;
  signIn: (name: string, email: string) => void;
  signInGuest: () => void;
  signOut: () => void;
  updateName: (name: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function loadUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as UserProfile;
  } catch {
    return null;
  }
}

function persistUser(user: UserProfile | null) {
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(USER_KEY);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<UserProfile | null>(() => loadUser());

  const signIn = useCallback((name: string, email: string) => {
    const cleanName = name.trim() || 'SSLC Student';
    const cleanEmail = email.trim() || 'student@magizh.app';
    const next: UserProfile = {
      id: uid('user'),
      name: cleanName,
      email: cleanEmail,
      avatarColor: AVATAR_COLORS[Math.floor(Math.random() * AVATAR_COLORS.length)],
      createdAt: new Date().toISOString(),
    };
    persistUser(next);
    setUser(next);
  }, []);

  const signInGuest = useCallback(() => {
    const next: UserProfile = {
      id: uid('guest'),
      name: 'Guest Student',
      email: 'guest@magizh.app',
      avatarColor: '#7F8C6A',
      createdAt: new Date().toISOString(),
      isGuest: true,
    };
    persistUser(next);
    setUser(next);
  }, []);

  const signOut = useCallback(() => {
    persistUser(null);
    setUser(null);
  }, []);

  const updateName = useCallback((name: string) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = { ...prev, name: name.trim() || prev.name };
      persistUser(next);
      return next;
    });
  }, []);

  const value = useMemo(
    () => ({ user, signIn, signInGuest, signOut, updateName }),
    [user, signIn, signInGuest, signOut, updateName],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
