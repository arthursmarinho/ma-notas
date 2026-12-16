"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { isAxiosError } from "axios";
import type { ProfileResponse } from "@/app/interfaces/profile.interface";
import {
  SHELF_STATUS_OPTIONS,
  type ShelfStatus,
} from "@/app/interfaces/shelf.interface";
import { useAuth } from "@/app/providers/AuthProvider";
import { mediaDetailHref, mediaTypeLabel } from "@/lib/media-routes";
import { fetchMyProfile } from "@/services/profile.service";
import PortalFrame from "./PortalFrame";

function resolveProfileError(error: unknown): string {
  const fallback = "Não foi possível carregar o perfil. Tente de novo.";
  if (!isAxiosError(error)) return fallback;

  const message = (error.response?.data as { message?: unknown } | undefined)
    ?.message;
  if (typeof message === "string" && message.trim()) return message;
  if (Array.isArray(message) && message.length > 0) {
    return message
      .filter((part): part is string => typeof part === "string")
      .join(" ");
  }
  return fallback;
}

function formatMonthLabel(year: number, month: number): string {
  const date = new Date(year, month - 1, 1);
  return new Intl.DateTimeFormat("pt-BR", {
    month: "long",
    year: "numeric",
  }).format(date);
}

function formatReviewDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function groupShelvesByStatus(shelves: ProfileResponse["shelves"]) {
  const groups: Record<ShelfStatus, ProfileResponse["shelves"]> = {
    WANT_TO_CONSUME: [],
    IN_PROGRESS: [],
    COMPLETED: [],
  };

  for (const entry of shelves) {
    groups[entry.status].push(entry);
  }

  return groups;
}

export default function ProfileView() {
  const router = useRouter();
  const { user, status: authStatus, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState<ProfileResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authStatus === "loading") return;

    if (!isAuthenticated) {
      router.replace(`/login?next=${encodeURIComponent("/perfil")}`);
      return;
    }

    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchMyProfile();
        if (!cancelled) {
          setProfile(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(resolveProfileError(err));
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [authStatus, isAuthenticated, router]);

  const shelvesByStatus = useMemo(
    () => (profile ? groupShelvesByStatus(profile.shelves) : null),
    [profile],
  );

  if (authStatus === "loading" || (isAuthenticated && loading && !profile)) {
    return (
      <PortalFrame title="Perfil">
        <p className="text-sm text-(--ma-muted)">Carregando perfil…</p>
      </PortalFrame>
    );
  }

  if (!isAuthenticated) {
    return (
      <PortalFrame title="Perfil">
        <p className="text-sm text-(--ma-muted)">Redirecionando para o login…</p>
      </PortalFrame>
    );
  }

  if (error && !profile) {
    return (
      <PortalFrame title="Perfil">
        <p role="alert" className="text-sm text-(--ma-danger)">
          {error}
        </p>
      </PortalFrame>
    );
  }

  if (!profile || !shelvesByStatus) {
    return null;
  }

  const displayName = profile.user.username || user?.username || "usuário";
  const monthLabel = formatMonthLabel(profile.month.year, profile.month.month);

  return (
    <PortalFrame title={`Perfil · @${displayName}`}>
      <div className="border border-(--ma-line) bg-(--ma-surface) shadow-(--ma-card-shadow)">
        <header className="border-b border-(--ma-line-strong) bg-(--ma-panel) px-3 py-2">
          <h1 className="font-serif text-base text-(--ma-ink-inverse)">
            Concluídos este mês
          </h1>
        </header>
        <div className="px-4 py-4">
          <p className="text-xs capitalize text-(--ma-muted)">{monthLabel}</p>
          <p className="mt-1 font-serif text-4xl tabular-nums text-(--ma-ink)">
            {profile.monthlyCompletions}
          </p>
          <p className="mt-1 text-xs text-(--ma-muted)">
            {profile.monthlyCompletions === 1
              ? "item marcado como concluído"
              : "itens marcados como concluídos"}
          </p>
        </div>
      </div>

      <section id="estante" className="mt-3 scroll-mt-24 border border-(--ma-line) bg-(--ma-surface) shadow-(--ma-card-shadow)">
        <header className="border-b border-(--ma-line-strong) bg-(--ma-panel) px-3 py-2">
          <h2 className="font-serif text-base text-(--ma-ink-inverse)">Estante</h2>
        </header>
        <div className="space-y-6 p-3">
          {SHELF_STATUS_OPTIONS.map((option) => {
            const entries = shelvesByStatus[option.value];
            return (
              <div key={option.value}>
                <div className="mb-2 flex items-baseline justify-between gap-3 border-b border-(--ma-line-soft) pb-1">
                  <h3 className="text-sm font-bold text-(--ma-ink)">
                    {option.label}
                  </h3>
                  <span className="text-xs text-(--ma-muted)">{entries.length}</span>
                </div>

                {entries.length === 0 ? (
                  <p className="border border-dashed border-(--ma-line) bg-(--ma-surface-alt) px-3 py-3 text-sm text-(--ma-muted)">
                    Nada por aqui ainda.
                  </p>
                ) : (
                  <ul className="divide-y divide-(--ma-line-soft) border border-(--ma-line-soft)">
                    {entries.map((entry) => (
                      <li key={entry.id}>
                        <Link
                          href={mediaDetailHref(
                            entry.mediaItem.type,
                            entry.mediaItem.externalId,
                          )}
                          className="flex gap-3 p-2 no-underline hover:bg-(--ma-accent-soft)"
                        >
                          <div className="relative h-14 w-10 shrink-0 overflow-hidden border border-(--ma-line-soft) bg-(--ma-surface-alt)">
                            {entry.mediaItem.imageUrl ? (
                              <Image
                                src={entry.mediaItem.imageUrl}
                                alt=""
                                fill
                                sizes="40px"
                                className="object-cover"
                                unoptimized
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center text-[10px] text-(--ma-muted)">
                                —
                              </div>
                            )}
                          </div>
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-(--ma-accent) underline">
                              {entry.mediaItem.title}
                            </p>
                            <p className="mt-0.5 text-xs text-(--ma-muted)">
                              {mediaTypeLabel(entry.mediaItem.type)}
                              {entry.mediaItem.creator
                                ? ` · ${entry.mediaItem.creator}`
                                : ""}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-3 border border-(--ma-line) bg-(--ma-surface) shadow-(--ma-card-shadow)">
        <header className="border-b border-(--ma-line-strong) bg-(--ma-panel) px-3 py-2">
          <h2 className="font-serif text-base text-(--ma-ink-inverse)">Suas avaliações</h2>
        </header>

        {profile.reviews.length === 0 ? (
          <p className="p-4 text-sm text-(--ma-muted)">
            Você ainda não publicou avaliações.{" "}
            <Link href="/#search">Buscar um título</Link> para começar.
          </p>
        ) : (
          <ul className="divide-y divide-(--ma-line-soft)">
            {profile.reviews.map((review) => (
              <li key={review.id} className="px-4 py-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <Link
                      href={mediaDetailHref(
                        review.mediaItem.type,
                        review.mediaItem.externalId,
                      )}
                      className="font-bold"
                    >
                      {review.mediaItem.title}
                    </Link>
                    <p className="mt-0.5 text-xs text-(--ma-muted)">
                      {mediaTypeLabel(review.mediaItem.type)} ·{" "}
                      {formatReviewDate(review.createdAt)}
                    </p>
                  </div>
                  <p
                    className="text-sm text-(--ma-accent)"
                    aria-label={`${review.score} de 5 estrelas`}
                  >
                    {"★".repeat(review.score)}
                    <span className="text-(--ma-panel-muted)">
                      {"★".repeat(5 - review.score)}
                    </span>
                  </p>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-(--ma-ink)">
                  {review.body}
                </p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </PortalFrame>
  );
}
