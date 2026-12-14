"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Music2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { resolveAuthError, useAuth } from "@/app/providers/AuthProvider";
import {
  SEARCH_CATEGORIES,
  formatProviderWarning,
  useMediaSearch,
} from "@/hooks/useMediaSearch";
import { useHomeShelf } from "@/hooks/useHomeShelf";
import { mediaDetailHref, mediaTypeLabel } from "@/lib/media-routes";
import SearchResultCard from "../SearchResultCard";

export default function HomePortal() {
  const search = useMediaSearch();
  const shelf = useHomeShelf(6);
  const { isAuthenticated, user, logout, login } = useAuth();
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState<string | null>(null);
  const [loggingIn, setLoggingIn] = useState(false);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoginError(null);
    setLoggingIn(true);
    try {
      await login({ identifier: username.trim(), password });
      setPassword("");
      router.refresh();
    } catch (err) {
      setLoginError(
        resolveAuthError(err, "Não foi possível entrar. Tente de novo."),
      );
    } finally {
      setLoggingIn(false);
    }
  }

  return (
    <div className="bg-white text-black">
      <div className="mx-auto w-full max-w-[980px] px-2 py-3 sm:px-3 sm:py-4">
        <div className="mb-3 border border-[#999] bg-white px-4 py-3 shadow-[2px_2px_6px_rgba(0,0,0,0.15)]">
          <p className="font-serif text-2xl font-bold tracking-tight text-black sm:text-3xl">
            MA-REVIEWS
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_260px]">
          <section
            id="search"
            className="border border-black bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.18)]"
          >
            <div className="border-b border-[#ccc] bg-white px-4 py-8 sm:px-8 sm:py-12">
              <p className="mb-4 text-center font-serif text-xl text-black sm:text-2xl">
                Qual seu desejo para hoje?
              </p>

              <div className="mx-auto max-w-lg border border-[#999] bg-white p-3 shadow-[inset_0_1px_2px_rgba(0,0,0,0.08)]">
                <label
                  htmlFor={search.inputId}
                  className="mb-1 block text-xs text-[#555]"
                >
                  Clique para pesquisar
                </label>
                <Input
                  id={search.inputId}
                  value={search.query}
                  onChange={(e) => search.setQuery(e.target.value)}
                  placeholder="Livro, filme, música, vídeo…"
                  className="h-10 border border-[#999] bg-[#fafafa] px-2 text-sm shadow-none focus-visible:ring-1 focus-visible:ring-[#1d4ed8]"
                  autoComplete="off"
                />

                <div className="mt-2 flex flex-wrap gap-1">
                  {SEARCH_CATEGORIES.map((item) => {
                    const on = search.category === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() => search.setCategory(item.value)}
                        className={`cursor-pointer border px-2 py-1 text-[10px] ${
                          on
                            ? "border-[#1d4ed8] bg-[#1d4ed8] text-white"
                            : "border-[#999] bg-white text-black hover:bg-[#eee]"
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 text-center">
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById(search.inputId)?.focus()
                  }
                  className="cursor-pointer border border-[#163a8a] bg-gradient-to-b from-[#3b82f6] to-[#1d4ed8] px-5 py-2 text-sm font-bold uppercase tracking-wide text-white shadow-[0_2px_0_#163a8a]"
                >
                  Buscar agora
                </button>
                <div className="mx-auto mt-2 h-0.5 w-28 bg-[#f5d76e]" />
              </div>
            </div>

            <div className="bg-white p-3" aria-live="polite">
              {search.loading && (
                <p className="text-sm text-[#555]">Buscando…</p>
              )}
              {search.error && !search.loading && (
                <p className="text-sm text-[#cc0000]">{search.error}</p>
              )}
              {search.showEmpty && (
                <p className="text-sm text-[#555]">
                  Nenhum resultado para “{search.query.trim()}”.
                  {search.providerErrors.length > 0
                    ? ` ${formatProviderWarning(search.providerErrors)}`
                    : ""}
                </p>
              )}
              {!search.loading && search.results.length > 0 && (
                <ul className="divide-y divide-[#ddd] border border-[#ccc]">
                  {search.results.map((item) => (
                    <li key={`${item.type}:${item.externalId}`}>
                      <SearchResultCard item={item} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </section>

          <aside className="flex flex-col gap-3">
            {/* Login — matches 2010 portal widget */}
            <div className="border border-[#333] bg-[#0c0c0c] p-3 text-white shadow-[2px_2px_8px_rgba(0,0,0,0.25)]">
              {isAuthenticated && user ? (
                <>
                  <p className="text-xs text-[#4db8ff]">Logado como</p>
                  <p className="mt-1 text-base text-white">{user.username}</p>
                  <div className="mt-3 flex flex-col gap-2">
                    <Link
                      href="/perfil"
                      className="block border border-[#2a6db5] bg-[#111] px-3 py-2 text-center text-sm text-[#4db8ff] no-underline hover:bg-[#1a1a1a]"
                    >
                      Abrir perfil
                    </Link>
                    <button
                      type="button"
                      onClick={logout}
                      className="cursor-pointer border border-[#2a6db5] bg-[#111] px-3 py-2 text-sm text-[#4db8ff] hover:bg-[#1a1a1a]"
                    >
                      Sair
                    </button>
                  </div>
                </>
              ) : (
                <form onSubmit={handleLogin} className="space-y-3">
                  <div>
                    <div className="mb-1 flex items-baseline gap-1.5 text-[11px]">
                      <label htmlFor="portal-username" className="text-white">
                        Username or e-mail
                      </label>
                      <Link
                        href="/login"
                        className="text-[10px] text-[#4db8ff] no-underline hover:underline"
                      >
                        (forgot?)
                      </Link>
                    </div>
                    <input
                      id="portal-username"
                      name="username"
                      type="text"
                      autoComplete="username"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      required
                      className="h-7 w-full border border-[#555] bg-[#c8c8c8] px-1.5 text-sm text-black outline-none focus:border-[#4db8ff]"
                    />
                  </div>

                  <div>
                    <div className="mb-1 flex items-baseline gap-1.5 text-[11px]">
                      <label htmlFor="portal-password" className="text-white">
                        Password
                      </label>
                      <Link
                        href="/login"
                        className="text-[10px] text-[#4db8ff] no-underline hover:underline"
                      >
                        (forgot?)
                      </Link>
                    </div>
                    <input
                      id="portal-password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="h-7 w-full border border-[#555] bg-[#c8c8c8] px-1.5 text-sm text-black outline-none focus:border-[#4db8ff]"
                    />
                  </div>

                  {loginError ? (
                    <p className="text-[11px] text-[#ff6b6b]">{loginError}</p>
                  ) : null}

                  <div className="flex gap-2 pt-1">
                    <Link
                      href="/register"
                      className="flex-1 border border-[#2a6db5] bg-[#111] px-2 py-1.5 text-center text-[11px] leading-tight text-[#4db8ff] no-underline hover:bg-[#1a1a1a]"
                    >
                      Create an account
                    </Link>
                    <button
                      type="submit"
                      disabled={loggingIn}
                      className="cursor-pointer border border-[#2a6db5] bg-[#111] px-3 py-1.5 text-[11px] text-[#4db8ff] hover:bg-[#1a1a1a] disabled:opacity-60"
                    >
                      {loggingIn ? "…" : "Log in"}
                    </button>
                  </div>
                </form>
              )}
            </div>

            <div className="border border-[#999] bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.15)]">
              <header className="flex items-center gap-2 border-b border-black bg-black px-3 py-2">
                <Music2 className="size-4 text-[#f5d76e]" />
                <p className="font-serif text-sm tracking-wide text-white">
                  Minha estante
                </p>
              </header>

              {!shelf.isAuthenticated ? (
                <div className="p-3 text-sm text-[#555]">
                  <Link href="/login?next=/">Faça login</Link> para ver os itens
                  salvos.
                </div>
              ) : shelf.loading ? (
                <p className="p-3 text-sm text-[#555]">Carregando…</p>
              ) : shelf.error ? (
                <p className="p-3 text-sm text-[#cc0000]">{shelf.error}</p>
              ) : shelf.preview.length === 0 ? (
                <p className="p-3 text-sm text-[#555]">
                  Estante vazia. Busque e salve na ficha.
                </p>
              ) : (
                <ul className="divide-y divide-[#ddd]">
                  {shelf.preview.map((entry) => {
                    const item = entry.mediaItem;
                    return (
                      <li key={entry.id}>
                        <Link
                          href={mediaDetailHref(item.type, item.externalId)}
                          className="flex items-center gap-2 px-3 py-2 text-sm no-underline hover:bg-[#e8f0fe]"
                        >
                          <span className="relative h-10 w-8 shrink-0 overflow-hidden border border-[#ccc] bg-[#eee]">
                            {item.imageUrl ? (
                              <Image
                                src={item.imageUrl}
                                alt=""
                                fill
                                className="object-cover"
                                sizes="32px"
                                unoptimized
                              />
                            ) : null}
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate font-bold text-[#1d4ed8] underline">
                              {item.title}
                            </span>
                            <span className="block truncate text-[10px] text-[#555] no-underline">
                              {mediaTypeLabel(item.type)}
                            </span>
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}

              {shelf.isAuthenticated ? (
                <div className="border-t border-[#ddd] px-3 py-2">
                  <Link href="/perfil" className="text-sm">
                    Ver estante completa
                  </Link>
                </div>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
