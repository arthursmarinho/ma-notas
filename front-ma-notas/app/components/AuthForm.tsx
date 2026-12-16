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

const inputClassName =
  "h-7 w-full border border-(--ma-panel-line) bg-(--ma-panel-input) px-1.5 text-sm text-(--ma-ink) outline-none focus:border-(--ma-panel-link) disabled:opacity-60";

export default function AuthForm({ mode, redirectTo = "/" }: AuthFormProps) {
  const router = useRouter();
  const { login, register } = useAuth();
  const copy = COPY[mode];
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      if (mode === "login") {
        await login({
          identifier: identifier.trim(),
          password,
        });
      } else {
        await register({
          email: email.trim(),
          username: username.trim(),
          password,
        });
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
      <div className="mx-auto max-w-[320px] border border-(--ma-panel-line) bg-(--ma-panel) p-4 text-(--ma-ink-inverse) shadow-(--ma-card-shadow)">
        <h1 className="font-serif text-lg text-(--ma-ink-inverse)">{copy.title}</h1>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {mode === "register" ? (
            <>
              <div>
                <label
                  htmlFor="auth-email"
                  className="mb-1 block text-[11px] text-(--ma-ink-inverse)"
                >
                  Email
                </label>
                <input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  maxLength={254}
                  required
                  disabled={submitting}
                  className={inputClassName}
                />
              </div>

              <div>
                <label
                  htmlFor="auth-username"
                  className="mb-1 block text-[11px] text-(--ma-ink-inverse)"
                >
                  Username
                </label>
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
                  className={inputClassName}
                />
              </div>
            </>
          ) : (
            <div>
              <div className="mb-1 flex items-baseline gap-1.5 text-[11px]">
                <label htmlFor="auth-identifier" className="text-(--ma-ink-inverse)">
                  Email or username
                </label>
                <span className="text-[10px] text-(--ma-panel-link)">(forgot?)</span>
              </div>
              <input
                id="auth-identifier"
                name="identifier"
                autoComplete="username"
                value={identifier}
                onChange={(event) => setIdentifier(event.target.value)}
                minLength={3}
                maxLength={254}
                required
                disabled={submitting}
                className={inputClassName}
              />
            </div>
          )}

          <div>
            <div className="mb-1 flex items-baseline gap-1.5 text-[11px]">
              <label htmlFor="auth-password" className="text-(--ma-ink-inverse)">
                Password
              </label>
              {mode === "login" ? (
                <span className="text-[10px] text-(--ma-panel-link)">(forgot?)</span>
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
              className={inputClassName}
            />
          </div>

          {error ? (
            <p role="alert" className="text-[11px] text-(--ma-danger-inverse)">
              {error}
            </p>
          ) : null}

          <div className="flex gap-2 pt-1">
            {mode === "login" ? (
              <>
                <Link
                  href={altHref}
                  className="flex-1 border border-(--ma-panel-link-line) bg-(--ma-panel) px-2 py-1.5 text-center text-[11px] leading-tight text-(--ma-panel-link) no-underline hover:bg-(--ma-panel-hi)"
                >
                  Create an account
                </Link>
                <button
                  type="submit"
                  disabled={submitting}
                  className="cursor-pointer border border-(--ma-panel-link-line) bg-(--ma-panel) px-3 py-1.5 text-[11px] text-(--ma-panel-link) hover:bg-(--ma-panel-hi) disabled:opacity-60"
                >
                  {submitting ? "…" : copy.submit}
                </button>
              </>
            ) : (
              <>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 cursor-pointer border border-(--ma-panel-link-line) bg-(--ma-panel) px-2 py-1.5 text-[11px] text-(--ma-panel-link) hover:bg-(--ma-panel-hi) disabled:opacity-60"
                >
                  {submitting ? "…" : copy.submit}
                </button>
                <Link
                  href={altHref}
                  className="border border-(--ma-panel-link-line) bg-(--ma-panel) px-3 py-1.5 text-center text-[11px] text-(--ma-panel-link) no-underline hover:bg-(--ma-panel-hi)"
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        </form>

        <p className="mt-4 text-[11px] text-(--ma-ink-inverse)/60">
          {copy.altPrompt}{" "}
          <Link href={altHref} className="text-(--ma-panel-link)">
            {copy.altLabel}
          </Link>
        </p>
      </div>
    </PortalFrame>
  );
}
