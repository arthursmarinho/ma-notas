"use client";

import Image from "next/image";
import Link from "next/link";
import { useHomeShelf } from "@/hooks/useHomeShelf";
import { mediaDetailHref, mediaTypeLabel } from "@/lib/media-routes";

export default function ShelfMiniList({
  limit = 8,
  compact = false,
}: {
  limit?: number;
  compact?: boolean;
}) {
  const shelf = useHomeShelf(limit);

  if (!shelf.isAuthenticated) {
    return (
      <p className="px-3 py-2 text-sm text-(--ma-muted)">
        <Link href="/login">Entre</Link> para ver sua estante aqui.
      </p>
    );
  }
  if (shelf.loading) {
    return <p className="px-3 py-2 text-sm text-(--ma-muted)">Carregando…</p>;
  }
  if (shelf.error) {
    return <p className="px-3 py-2 text-sm text-(--ma-danger)">{shelf.error}</p>;
  }
  if (shelf.preview.length === 0) {
    return (
      <p className="px-3 py-2 text-sm text-(--ma-muted)">
        Estante vazia. Busque algo e salve na ficha.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-0.5">
      {shelf.preview.map((entry) => {
        const item = entry.mediaItem;
        return (
          <li key={entry.id}>
            <Link
              href={mediaDetailHref(item.type, item.externalId)}
              className="flex rounded-xl items-center gap-3 px-2 py-1.5 no-underline hover:bg-(--ma-surface-alt)"
            >
              <span
                className={`relative rounded-lg shrink-0 overflow-hidden bg-(--ma-surface-alt) ${
                  compact ? "size-10" : "h-12 w-12"
                }`}
              >
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="48px"
                    unoptimized
                  />
                ) : null}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-semibold text-(--ma-ink)">
                  {item.title}
                </span>
                <span className="block truncate text-xs text-(--ma-muted)">
                  {mediaTypeLabel(item.type)}
                  {item.creator ? ` · ${item.creator}` : ""}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
