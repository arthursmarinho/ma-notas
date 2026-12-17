"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { resolveAuthError, useAuth } from "@/app/providers/AuthProvider";

const STYLE = {
  box: "rounded-3xl border border-(--ma-line) bg-(--ma-surface) p-5 text-(--ma-ink) shadow-(--ma-card-shadow)",
  input: "h-10 w-full rounded-lg border border-(--ma-line) bg-(--ma-surface-alt) px-3 text-sm text-(--ma-ink) outline-none focus:border-(--ma-accent)",
  submit: "w-full cursor-pointer rounded-lg bg-(--ma-accent) px-4 py-2.5 text-sm font-semibold text-(--ma-ink-inverse) hover:bg-(--ma-accent-strong) disabled:opacity-60",
  label: "text-xs text-(--ma-muted)",
};

export default function QuickLogin() {
  const { login } = useAuth();
  const router = useRouter();
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const style = STYLE;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login({ identifier: identifier.trim(), password });
      setPassword("");
      router.refresh();
    } catch (err) {
      setError(resolveAuthError(err, "Não foi possível entrar. Tente de novo."));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className={`space-y-4 ${style.box}`}>
      <div className="space-y-1.5">
        <label htmlFor={`quick-login-user`} className={`block ${style.label}`}>
          Usuário ou e-mail
        </label>
        <input
          id={`quick-login-user`}
          type="text"
          autoComplete="username"
          value={identifier}
          onChange={(event) => setIdentifier(event.target.value)}
          required
          className={style.input}
        />
      </div>
      <div className="space-y-1.5">
        <label htmlFor={`quick-login-pass`} className={`block ${style.label}`}>
          Senha
        </label>
        <input
          id={`quick-login-pass`}
          type="password"
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          className={style.input}
        />
      </div>
      {error ? <p className="text-xs text-(--ma-danger)">{error}</p> : null}
      <button type="submit" disabled={submitting} className={style.submit}>
        {submitting ? "Entrando…" : "Entrar"}
      </button>
      <p className="text-center text-xs opacity-80">
        Novo por aqui?{" "}
        <Link href="/register">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
