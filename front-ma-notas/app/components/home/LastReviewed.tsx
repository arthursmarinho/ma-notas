"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { MediaType } from "@/app/interfaces/search.interface";
import { formatProviderWarning } from "@/hooks/useMediaSearch";
import { mediaDetailHref } from "@/lib/media-routes";
import type { MediaSearchState } from "./SearchBox";
import { listLastReviewed } from "@/services/review.service";

export interface ReviewUser {
  id?: number;
  name?: string;
}

export interface ReviewMediaItem {
  id?: number;
  externalId?: string;
  title?: string;
  coverUrl?: string | null;
}

export interface Review {
  id: number;
  score: number;
  movieTitle: string;
  body: string;
  createdAt: string;
  updatedAt: string;
  mediaItemId: ReviewMediaItem;
  type: MediaType;
}

function formatDate(iso: string) {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

function LastReviewedList() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        setLoading(true);
        const data = await listLastReviewed();
        if (active) {
          setReviews(data);
        }
      } catch {
        if (active) {
          setError("Falha ao carregar revisões");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    load();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <p className="py-4 text-sm text-(--ma-muted)">Carregando…</p>;
  }

  if (error) {
    return <p className="py-4 text-sm text-(--ma-danger)">{error}</p>;
  }

  if (reviews.length === 0) {
    return (
      <p className="py-4 text-sm text-(--ma-muted)">Nenhuma revisão recente.</p>
    );
  }

  return (
    <ul className="">
      <h1 className="text-3xl mb-4">Últimas Reviews</h1>
      {reviews.map((review) => {
        const mediaItem = review.mediaItemId;
        const externalId =
          mediaItem?.externalId ??
          (mediaItem?.id != null ? String(mediaItem.id) : "");

        return (
          <li key={review.id}>
            {mediaItem?.coverUrl ? (
              <Image
                src={mediaItem.coverUrl}
                alt={"title"}
                width={64}
                height={96}
                className="h-24 w-16 shrink-0 rounded object-cover"
              />
            ) : null}
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-2">
                <span className="block truncate font-serif text-xl leading-tight text-(--ma-ink) group-hover:text-(--ma-accent)">
                  {review.movieTitle}
                </span>
                <span className="shrink-0 text-sm font-medium text-(--ma-accent)">
                  {review.score}/5
                </span>
              </span>
              <span className="mt-1 block text-xs tracking-wide text-(--ma-muted) uppercase">
                {formatDate(review.createdAt)}
              </span>
              {review.body ? (
                <span className="mt-2 line-clamp-2 block text-sm text-(--ma-muted)">
                  {review.body}
                </span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

export default function LastReviewed({ search }: { search: MediaSearchState }) {
  const hasQuery = search.query.trim().length > 0;

  if (!hasQuery) {
    return <LastReviewedList />;
  }

  return (
    <div aria-live="polite">
      {search.loading ? (
        <p className="py-4 text-sm text-(--ma-muted)">Buscando…</p>
      ) : null}
      {search.error && !search.loading ? (
        <p className="py-4 text-sm text-(--ma-danger)">{search.error}</p>
      ) : null}
      {search.showEmpty ? (
        <p className="py-4 text-sm text-(--ma-muted)">
          Nenhum resultado para “{search.query.trim()}”.
          {search.providerErrors.length > 0
            ? ` ${formatProviderWarning(search.providerErrors)}`
            : ""}
        </p>
      ) : null}
    </div>
  );
}
