"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { resolveAuthError, useAuth } from "@/app/providers/AuthProvider";

const STYLE = {
  box: "rounded-2xl bg-(--ma-panel) p-5 text-(--ma-panel-ink)",
  input: "h-10 w-full rounded-lg border border-(--ma-panel-line) bg-(--ma-panel-hi) px-3 text-sm text-(--ma-panel-ink) outline-none focus:border-(--ma-panel-link)",
  submit: "w-full cursor-pointer rounded-lg bg-(--ma-panel-link) px-4 py-2.5 text-sm font-semibold text-(--ma-panel) disabled:opacity-60",
  label: "text-xs text-(--ma-panel-muted)",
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
        <Link href="/register" className="text-(--ma-panel-link) hover:text-(--ma-panel-link-hi)">
          Criar conta
        </Link>
      </p>
    </form>
  );
}
