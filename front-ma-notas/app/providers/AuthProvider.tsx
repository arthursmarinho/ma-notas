"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { isAxiosError } from "axios";
import type {
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
} from "@/app/interfaces/auth.interface";
import {
  clearAuthToken,
  getAuthToken,
  setAuthToken,
} from "@/lib/auth-token";
import {
  fetchCurrentUser,
  login as loginRequest,
  register as registerRequest,
} from "@/services/auth.service";

type AuthStatus = "loading" | "authenticated" | "unauthenticated";

type AuthContextValue = {
  user: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [status, setStatus] = useState<AuthStatus>("loading");

  useEffect(() => {
    let cancelled = false;

    async function restoreSession() {
      const token = getAuthToken();
      if (!token) {
        if (!cancelled) {
          setUser(null);
          setStatus("unauthenticated");
        }
        return;
      }

      try {
        const me = await fetchCurrentUser();
        if (!cancelled) {
          setUser(me);
          setStatus("authenticated");
        }
      } catch {
        clearAuthToken();
        if (!cancelled) {
          setUser(null);
          setStatus("unauthenticated");
        }
      }
    }

    void restoreSession();
    return () => {
      cancelled = true;
    };
  }, []);

  const login = useCallback(async (credentials: LoginCredentials) => {
    const data = await loginRequest(credentials);
    setAuthToken(data.accessToken);
    setUser(data.user);
    setStatus("authenticated");
  }, []);

  const register = useCallback(async (credentials: RegisterCredentials) => {
    const data = await registerRequest(credentials);
    setAuthToken(data.accessToken);
    setUser(data.user);
    setStatus("authenticated");
  }, []);

  const logout = useCallback(() => {
    clearAuthToken();
    setUser(null);
    setStatus("unauthenticated");
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      status,
      isAuthenticated: status === "authenticated" && user !== null,
      login,
      register,
      logout,
    }),
    [user, status, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function resolveAuthError(error: unknown, fallback: string): string {
  if (!isAxiosError(error)) return fallback;

  const payload = error.response?.data as { message?: unknown } | undefined;
  const message = payload?.message;

  if (typeof message === "string" && message.trim()) {
    return translateAuthMessage(message);
  }

  if (Array.isArray(message) && message.length > 0) {
    return message
      .filter((part): part is string => typeof part === "string")
      .map(translateAuthMessage)
      .join(" ");
  }

  return fallback;
}

function translateAuthMessage(message: string): string {
  const map: Record<string, string> = {
    "Username already in use": "Este nome de usuário já está em uso.",
    "Email already in use": "Este e-mail já está em uso.",
    "Email or username already in use":
      "Este e-mail ou nome de usuário já está em uso.",
    "Invalid credentials": "Usuário/e-mail ou senha inválidos.",
    "Invalid token": "Sessão expirada. Entre novamente.",
    "Missing token": "Faça login para continuar.",
  };

  return map[message] ?? message;
}
