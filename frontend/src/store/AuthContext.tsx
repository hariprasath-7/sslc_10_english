import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { ApiError, apiFetch, type GoogleAuthResponse } from '../lib/api';
import type { UserProfile } from '../lib/types';
import { uid } from '../lib/utils';

const USER_KEY = 'magizh_english_user_v1';

const AVATAR_COLORS = ['#B08D57', '#7F8C6A', '#8A6D7C', '#5E8A96', '#9B6B5A', '#6E7FA3'];

interface AuthContextValue {
  user: UserProfile | null;
  signIn: (name: string, email: string) => void;
  signInGuest: () => void;
  signInWithGoogle: (idToken: string) => Promise<void>;
  signOut: () => void;
  updateName: (name: string) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function isTokenExpired(token: string) {
  try {
    const payloadPart = token.split('.')[1];
    if (!payloadPart) return true;
    const normalized = payloadPart.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(normalized);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    const payload = JSON.parse(new TextDecoder().decode(bytes)) as { exp?: number };
    return typeof payload.exp === 'number' && payload.exp * 1000 <= Date.now();
  } catch {
    return true;
  }
}

function loadUser(): UserProfile | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserProfile;
    if (parsed.token && isTokenExpired(parsed.token)) {
      localStorage.removeItem(USER_KEY);
      return null;
    }
    return parsed;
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
      authProvider: 'demo',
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
      authProvider: 'guest',
    };
    persistUser(next);
    setUser(next);
  }, []);

  const signInWithGoogle = useCallback(async (idToken: string) => {
    const data = await apiFetch<GoogleAuthResponse>('/api/auth/google', {
      method: 'POST',
      body: JSON.stringify({ idToken }),
    });

    if (!data?.token || !data?.user?.email) {
      throw new ApiError('Google Sign-In returned an incomplete response.', 500);
    }

    const next: UserProfile = {
      id: data.user.id,
      googleId: data.user.googleId,
      name: data.user.name || 'SSLC Student',
      email: data.user.email,
      picture: data.user.picture ?? null,
      role: data.user.role ?? 'student',
      avatarColor: AVATAR_COLORS[Math.abs(data.user.email.length) % AVATAR_COLORS.length],
      createdAt: new Date().toISOString(),
      authProvider: 'google',
      token: data.token,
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
    () => ({ user, signIn, signInGuest, signInWithGoogle, signOut, updateName }),
    [user, signIn, signInGuest, signInWithGoogle, signOut, updateName],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
