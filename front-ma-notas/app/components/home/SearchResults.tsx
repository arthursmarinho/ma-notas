"use client";

import Image from "next/image";
import Link from "next/link";
import type { NormalizedMediaItem } from "@/app/interfaces/search.interface";
import { formatProviderWarning } from "@/hooks/useMediaSearch";
import { mediaDetailHref, mediaTypeLabel } from "@/lib/media-routes";
import type { MediaSearchState } from "./SearchBox";

function Cover({
  item,
  className,
  sizes,
}: {
  item: NormalizedMediaItem;
  className: string;
  sizes: string;
}) {
  return (
    <span className={`relative rounded-lg block shrink-0 overflow-hidden bg-(--ma-surface-alt) ${className}`}>
      {item.imageUrl ? (
        <Image src={item.imageUrl} alt="" fill sizes={sizes} className="object-cover" unoptimized />
      ) : (
        <span className="flex h-full items-center justify-center text-xs text-(--ma-muted)">—</span>
      )}
    </span>
  );
}

function meta(item: NormalizedMediaItem): string {
  return [mediaTypeLabel(item.type), item.creator, item.releaseDate?.slice(0, 4)]
    .filter(Boolean)
    .join(" · ");
}

function ListResults({ items }: { items: NormalizedMediaItem[] }) {
  return (
    <ul className="divide-y divide-(--ma-line)">
      {items.map((item) => (
        <li key={`${item.type}:${item.externalId}`}>
          <Link
            href={mediaDetailHref(item.type, item.externalId)}
            className="group flex gap-4 py-4 no-underline"
          >
            <Cover item={item} className="h-24 w-16" sizes="64px" />
            <span className="min-w-0">
              <span className="block font-serif text-xl leading-tight text-(--ma-ink) group-hover:text-(--ma-accent)">
                {item.title}
              </span>
              <span className="mt-1 block text-xs tracking-wide text-(--ma-muted) uppercase">
                {meta(item)}
              </span>
              {item.description ? (
                <span className="mt-2 line-clamp-2 block text-sm text-(--ma-muted)">
                  {item.description}
                </span>
              ) : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function SearchResults({ search }: { search: MediaSearchState }) {
  const hasQuery = search.query.trim().length > 0;

  if (!hasQuery) return null;

  return (
    <div aria-live="polite">
      {search.loading ? <p className="py-4 text-sm text-(--ma-muted)">Buscando…</p> : null}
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
      {!search.loading && search.results.length > 0 ? <ListResults items={search.results} /> : null}
    </div>
  );
}
