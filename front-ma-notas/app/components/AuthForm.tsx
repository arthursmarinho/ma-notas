"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { resolveAuthError, useAuth } from "@/app/providers/AuthProvider";
import PortalFrame from "./PortalFrame";

type AuthMode = "login" | "register";

type AuthFormProps = {
  mode: AuthMode;
  redirectTo?: string;
};

const COPY: Record<
  AuthMode,
  {
    title: string;
    submit: string;
    altPrompt: string;
    altHref: string;
    altLabel: string;
    fallbackError: string;
  }
> = {
  login: {
    title: "Login",
    submit: "Log in",
    altPrompt: "Ainda não tem conta?",
    altHref: "/register",
    altLabel: "Create an account",
    fallbackError: "Não foi possível entrar. Tente de novo.",
  },
  register: {
    title: "Create an account",
    submit: "Create an account",
    altPrompt: "Já tem conta?",
    altHref: "/login",
    altLabel: "Log in",
    fallbackError: "Não foi possível criar a conta. Tente de novo.",
  },
};

export default function AuthForm({ mode, redirectTo = "/" }: AuthFormProps) {
  const router = useRouter();
  const { login, register } = useAuth();
  const copy = COPY[mode];
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const credentials = {
        username: username.trim(),
        password,
      };

      if (mode === "login") {
        await login(credentials);
      } else {
        await register(credentials);
      }

      router.replace(redirectTo);
      router.refresh();
    } catch (err) {
      setError(resolveAuthError(err, copy.fallbackError));
      setSubmitting(false);
    }
  }

  const altHref =
    redirectTo && redirectTo !== "/"
      ? `${copy.altHref}?next=${encodeURIComponent(redirectTo)}`
      : copy.altHref;

  return (
    <PortalFrame title="MA-REVIEWS">
      <div className="mx-auto max-w-[320px] border border-[#333] bg-[#0c0c0c] p-4 text-white shadow-[2px_2px_8px_rgba(0,0,0,0.25)]">
        <h1 className="font-serif text-lg text-white">{copy.title}</h1>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <div>
            <div className="mb-1 flex items-baseline gap-1.5 text-[11px]">
              <label htmlFor="auth-username" className="text-white">
                Username
              </label>
              {mode === "login" ? (
                <span className="text-[10px] text-[#4db8ff]">(forgot?)</span>
              ) : null}
            </div>
            <input
              id="auth-username"
              name="username"
              autoComplete="username"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              minLength={3}
              maxLength={32}
              pattern="[a-zA-Z0-9_]+"
              title="Apenas letras, números e underscore"
              required
              disabled={submitting}
              className="h-7 w-full border border-[#555] bg-[#c8c8c8] px-1.5 text-sm text-black outline-none focus:border-[#4db8ff] disabled:opacity-60"
            />
          </div>

          <div>
            <div className="mb-1 flex items-baseline gap-1.5 text-[11px]">
              <label htmlFor="auth-password" className="text-white">
                Password
              </label>
              {mode === "login" ? (
                <span className="text-[10px] text-[#4db8ff]">(forgot?)</span>
              ) : null}
            </div>
            <input
              id="auth-password"
              name="password"
              type="password"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              maxLength={72}
              required
              disabled={submitting}
              className="h-7 w-full border border-[#555] bg-[#c8c8c8] px-1.5 text-sm text-black outline-none focus:border-[#4db8ff] disabled:opacity-60"
            />
          </div>

          {error ? (
            <p role="alert" className="text-[11px] text-[#ff6b6b]">
              {error}
            </p>
          ) : null}

          <div className="flex gap-2 pt-1">
            {mode === "login" ? (
              <>
                <Link
                  href={altHref}
                  className="flex-1 border border-[#2a6db5] bg-[#111] px-2 py-1.5 text-center text-[11px] leading-tight text-[#4db8ff] no-underline hover:bg-[#1a1a1a]"
                >
                  Create an account
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer border border-[#2a6db5] bg-[#111] px-3 py-1.5 text-[11px] text-[#4db8ff] hover:bg-[#1a1a1a] disabled:opacity-60"
                >
                  {submitting ? "…" : copy.submit}
                </button>
              </>
            ) : (
              <>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 cursor-pointer border border-[#2a6db5] bg-[#111] px-2 py-1.5 text-[11px] text-[#4db8ff] hover:bg-[#1a1a1a] disabled:opacity-60"
                >
                  {submitting ? "…" : copy.submit}
                </button>
                <Link
                  href={altHref}
                  className="border border-[#2a6db5] bg-[#111] px-3 py-1.5 text-center text-[11px] text-[#4db8ff] no-underline hover:bg-[#1a1a1a]"
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        </form>

        <p className="mt-4 text-[11px] text-white/60">
          {copy.altPrompt}{" "}
          <Link href={altHref} className="text-[#4db8ff]">
            {copy.altLabel}
          </Link>
        </p>
      </div>
    </PortalFrame>
  );
}
