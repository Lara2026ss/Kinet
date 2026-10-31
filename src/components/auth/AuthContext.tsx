'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import type { UserRole } from '@/lib/server/auth';

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatarSeed?: string;
  createdAt?: string;
  isEmailVerified?: boolean;
  preferences?: {
    telemetryOptIn: boolean;
    notifyOnRelease: boolean;
    developerMode: boolean;
  };
  apiKeys?: {
    id: string;
    keyPrefix: string;
    name: string;
    createdAt: string;
  }[];
}

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  login: (email: string, pass: string, rememberMe?: boolean) => Promise<{ ok: boolean; error?: string }>;
  register: (email: string, name: string, pass: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  hasRole: (role: UserRole) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/auth/me', { cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = async (email: string, pass: string, rememberMe = true) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass, rememberMe }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        return { ok: false, error: data.error || 'Credenciales inválidas' };
      }
      setUser(data.user);
      return { ok: true };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error de red';
      return { ok: false, error: message };
    }
  };

  const register = async (email: string, name: string, pass: string) => {
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, name, password: pass }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        return { ok: false, error: data.error || 'Fallo en registro' };
      }
      await refresh();
      return { ok: true };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Error de red';
      return { ok: false, error: message };
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      setUser(null);
    }
  };

  const hasRole = (role: UserRole) => {
    if (!user) return false;
    if (user.role === 'admin') return true; // El admin tiene acceso jerárquico total
    return user.role === role;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refresh, hasRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe utilizarse dentro de un AuthProvider');
  }
  return context;
}
