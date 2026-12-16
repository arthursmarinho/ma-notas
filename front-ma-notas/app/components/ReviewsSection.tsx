"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { isAxiosError } from "axios";
import type { MediaDetailResponse } from "@/app/interfaces/search.interface";
import type { Review } from "@/app/interfaces/review.interface";
import { useAuth } from "@/app/providers/AuthProvider";
import {
  createReview,
  deleteReview,
  listReviewsForMedia,
  updateReview,
} from "@/services/review.service";

type ReviewsSectionProps = {
  item: MediaDetailResponse;
};

function resolveReviewError(error: unknown, fallback: string): string {
  if (!isAxiosError(error)) return fallback;

  const message = (error.response?.data as { message?: unknown } | undefined)
    ?.message;

  const raw =
    typeof message === "string"
      ? message
      : Array.isArray(message)
        ? message
            .filter((part): part is string => typeof part === "string")
            .join(" ")
        : "";

  if (!raw.trim()) return fallback;

  const map: Record<string, string> = {
    "You already reviewed this media item":
      "Você já avaliou este título. Edite a avaliação existente.",
    "You can only update your own reviews":
      "Você só pode editar as suas avaliações.",
    "You can only delete your own reviews":
      "Você só pode excluir as suas avaliações.",
    "Review not found": "Avaliação não encontrada.",
  };

  return map[raw] ?? raw;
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

function StarRating({
  value,
  onChange,
  disabled,
}: {
  value: number;
  onChange?: (score: number) => void;
  disabled?: boolean;
}) {
  const interactive = Boolean(onChange) && !disabled;

  return (
    <div
      className="flex items-center gap-1"
      role={interactive ? "radiogroup" : "img"}
      aria-label={interactive ? "Nota de 1 a 5" : `${value} de 5 estrelas`}
    >
      {[1, 2, 3, 4, 5].map((score) => {
        const active = score <= value;
        if (!interactive) {
          return (
            <span
              key={score}
              className={active ? "text-(--ma-accent)" : "text-(--ma-panel-muted)"}
              aria-hidden
            >
              ★
            </span>
          );
        }

        return (
          <button
            key={score}
            type="button"
            role="radio"
            aria-checked={value === score}
            aria-label={`${score} estrela${score > 1 ? "s" : ""}`}
            disabled={disabled}
            onClick={() => onChange?.(score)}
            className={`cursor-pointer text-lg leading-none ${
              active ? "text-(--ma-accent)" : "text-(--ma-panel-muted) hover:text-(--ma-panel-link-hi)"
            }`}
          >
            ★
          </button>
        );
      })}
    </div>
  );
}

export default function ReviewsSection({ item }: ReviewsSectionProps) {
  const { user, isAuthenticated, status: authStatus } = useAuth();
  const pathname = usePathname();
  const loginHref = `/login?next=${encodeURIComponent(pathname)}`;

  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [score, setScore] = useState(5);
  const [body, setBody] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editScore, setEditScore] = useState(5);
  const [editBody, setEditBody] = useState("");
  const [savingEdit, setSavingEdit] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const ownReview = useMemo(
    () =>
      user ? reviews.find((review) => review.user.id === user.id) : undefined,
    [reviews, user],
  );

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const data = await listReviewsForMedia(item.type, item.externalId);
        if (!cancelled) {
          setReviews(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            resolveReviewError(
              err,
              "Não foi possível carregar as avaliações.",
            ),
          );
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
  }, [item.type, item.externalId]);

  async function handleCreate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setFormError(null);

    try {
      const created = await createReview({
        type: item.type,
        externalId: item.externalId,
        title: item.title,
        description: item.description ?? null,
        imageUrl: item.imageUrl ?? null,
        creator: item.creator ?? null,
        releaseDate: item.releaseDate ?? null,
        externalRating: item.externalRating ?? null,
        score,
        body: body.trim(),
      });
      setReviews((current) => [created, ...current]);
      setBody("");
      setScore(5);
    } catch (err) {
      setFormError(
        resolveReviewError(err, "Não foi possível publicar a avaliação."),
      );
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(review: Review) {
    setEditingId(review.id);
    setEditScore(review.score);
    setEditBody(review.body);
    setFormError(null);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditBody("");
    setEditScore(5);
  }

  async function handleUpdate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (editingId === null || savingEdit) return;

    setSavingEdit(true);
    setFormError(null);

    try {
      const updated = await updateReview(editingId, {
        score: editScore,
        body: editBody.trim(),
      });
      setReviews((current) =>
        current.map((review) => (review.id === updated.id ? updated : review)),
      );
      cancelEdit();
    } catch (err) {
      setFormError(
        resolveReviewError(err, "Não foi possível salvar a avaliação."),
      );
    } finally {
      setSavingEdit(false);
    }
  }

  async function handleDelete(reviewId: number) {
    if (deletingId !== null) return;
    const confirmed = window.confirm(
      "Excluir esta avaliação? Esta ação não pode ser desfeita.",
    );
    if (!confirmed) return;

    setDeletingId(reviewId);
    setFormError(null);

    try {
      await deleteReview(reviewId);
      setReviews((current) =>
        current.filter((review) => review.id !== reviewId),
      );
      if (editingId === reviewId) {
        cancelEdit();
      }
    } catch (err) {
      setFormError(
        resolveReviewError(err, "Não foi possível excluir a avaliação."),
      );
    } finally {
      setDeletingId(null);
    }
  }

  const showCreateForm =
    isAuthenticated && !ownReview && authStatus === "authenticated";
  const isEmpty = !loading && reviews.length === 0;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="border border-(--ma-line) bg-(--ma-surface) shadow-(--ma-card-shadow)"
    >
      <header className="border-b border-(--ma-line-strong) bg-(--ma-panel) px-3 py-2">
        <h2 id="reviews-heading" className="font-serif text-base text-(--ma-ink-inverse)">
          Avaliações da comunidade
        </h2>
      </header>

      <div className="p-3">
        {loading ? (
          <p className="text-sm text-(--ma-muted)">Carregando avaliações…</p>
        ) : null}

        {error ? (
          <p role="alert" className="text-sm text-(--ma-danger)">
            {error}
          </p>
        ) : null}

        {isEmpty ? (
          <p className="text-sm leading-relaxed text-(--ma-muted)">
            Ainda não há avaliações para “{item.title}”. Seja o primeiro.
          </p>
        ) : (
          <p className="text-sm text-(--ma-muted)">
            {reviews.length}{" "}
            {reviews.length === 1 ? "avaliação" : "avaliações"}
          </p>
        )}

        {!loading && !isAuthenticated && authStatus !== "loading" ? (
          <div className="mt-3">
            <Link href={loginHref}>Entrar para avaliar</Link>
            <p className="mt-1 text-xs text-(--ma-muted)">
              Faça login para publicar sua avaliação.
            </p>
          </div>
        ) : null}

        {showCreateForm ? (
          <form
            onSubmit={handleCreate}
            className="mt-4 space-y-2 border border-(--ma-line-soft) bg-(--ma-surface-alt) p-3"
          >
            <p className="text-sm font-bold text-(--ma-ink)">Escrever avaliação</p>
            <StarRating
              value={score}
              onChange={setScore}
              disabled={submitting}
            />
            <textarea
              value={body}
              onChange={(event) => setBody(event.target.value)}
              required
              minLength={1}
              maxLength={5000}
              disabled={submitting}
              rows={4}
              placeholder="O que você achou?"
              className="w-full border border-(--ma-line) bg-(--ma-surface) px-2 py-1.5 text-sm outline-none focus:border-(--ma-accent) disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={submitting || body.trim().length === 0}
              className="cursor-pointer border border-(--ma-accent-strong) bg-gradient-to-b from-(--ma-accent-hi) to-(--ma-accent) px-3 py-1.5 text-sm font-bold text-(--ma-ink-inverse) disabled:opacity-60"
            >
              {submitting ? "Publicando…" : "Publicar avaliação"}
            </button>
          </form>
        ) : null}

        {formError ? (
          <p role="alert" className="mt-3 text-sm text-(--ma-danger)">
            {formError}
          </p>
        ) : null}

        {!loading && reviews.length > 0 ? (
          <ul className="mt-4 divide-y divide-(--ma-line-soft) border border-(--ma-line-soft)">
            {reviews.map((review) => {
              const isOwn = user?.id === review.user.id;
              const isEditing = editingId === review.id;

              return (
                <li key={review.id} className="bg-(--ma-surface) px-3 py-3">
                  {isEditing ? (
                    <form onSubmit={handleUpdate} className="space-y-2">
                      <p className="text-sm font-bold">
                        @{review.user.username} · Editando
                      </p>
                      <StarRating
                        value={editScore}
                        onChange={setEditScore}
                        disabled={savingEdit}
                      />
                      <textarea
                        value={editBody}
                        onChange={(event) => setEditBody(event.target.value)}
                        required
                        minLength={1}
                        maxLength={5000}
                        disabled={savingEdit}
                        rows={4}
                        className="w-full border border-(--ma-line) bg-(--ma-surface) px-2 py-1.5 text-sm outline-none focus:border-(--ma-accent) disabled:opacity-60"
                      />
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="submit"
                          disabled={savingEdit || editBody.trim().length === 0}
                          className="cursor-pointer border border-(--ma-accent-strong) bg-(--ma-accent) px-2 py-1 text-xs font-bold text-(--ma-ink-inverse) disabled:opacity-60"
                        >
                          {savingEdit ? "Salvando…" : "Salvar"}
                        </button>
                        <button
                          type="button"
                          disabled={savingEdit}
                          onClick={cancelEdit}
                          className="cursor-pointer border border-(--ma-line) bg-(--ma-surface-alt) px-2 py-1 text-xs text-(--ma-ink) disabled:opacity-60"
                        >
                          Cancelar
                        </button>
                      </div>
                    </form>
                  ) : (
                    <>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <p className="text-sm font-bold text-(--ma-ink)">
                            @{review.user.username}
                            {isOwn ? (
                              <span className="ml-1 text-xs font-normal text-(--ma-muted)">
                                (você)
                              </span>
                            ) : null}
                          </p>
                          <p className="text-xs text-(--ma-muted)">
                            {formatReviewDate(review.createdAt)}
                          </p>
                        </div>
                        <StarRating value={review.score} />
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-(--ma-ink)">
                        {review.body}
                      </p>
                      {isOwn ? (
                        <div className="mt-2 flex flex-wrap gap-3 text-sm">
                          <button
                            type="button"
                            onClick={() => startEdit(review)}
                            className="cursor-pointer border-0 bg-transparent p-0 text-(--ma-accent) underline"
                          >
                            Editar
                          </button>
                          <button
                            type="button"
                            disabled={deletingId === review.id}
                            onClick={() => void handleDelete(review.id)}
                            className="cursor-pointer border-0 bg-transparent p-0 text-(--ma-danger) underline disabled:opacity-60"
                          >
                            {deletingId === review.id
                              ? "Excluindo…"
                              : "Excluir"}
                          </button>
                        </div>
                      ) : null}
                    </>
                  )}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
