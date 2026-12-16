import Image from "next/image";
import Link from "next/link";
import type { MediaDetailResponse } from "@/app/interfaces/search.interface";
import { mediaTypeLabel } from "@/lib/media-routes";
import PortalFrame from "./PortalFrame";
import ReviewsSection from "./ReviewsSection";
import ShelfControls from "./ShelfControls";
import YoutubeEmbed from "./YoutubeEmbed";

type MediaDetailViewProps = {
  item: MediaDetailResponse;
};

function formatReleaseDate(value: string | null | undefined): string | null {
  if (!value) return null;
  const year = value.slice(0, 4);
  if (/^\d{4}$/.test(year)) return year;
  return value;
}

export default function MediaDetailView({ item }: MediaDetailViewProps) {
  const kindLabel = mediaTypeLabel(item.type);
  const release = formatReleaseDate(item.releaseDate);
  const isYoutube = item.type === "YOUTUBE";

  return (
    <PortalFrame title={kindLabel}>
      <p className="mb-3 text-sm">
        <Link href="/#search">← Voltar à busca</Link>
      </p>

      <article className="border border-(--ma-line) bg-(--ma-surface) shadow-(--ma-card-shadow)">
        <header className="border-b border-(--ma-line-strong) bg-(--ma-panel) px-3 py-2">
          <h1 className="font-serif text-base text-(--ma-ink-inverse) sm:text-lg">
            {item.title}
          </h1>
        </header>

        <div className="flex flex-col gap-6 p-4 sm:flex-row sm:gap-8">
          {!isYoutube && (
            <div className="relative mx-auto aspect-2/3 w-40 shrink-0 overflow-hidden border border-(--ma-line) bg-(--ma-surface-alt) sm:mx-0 sm:w-44">
              {item.imageUrl ? (
                <Image
                  src={item.imageUrl}
                  alt=""
                  fill
                  sizes="176px"
                  className="object-cover"
                  unoptimized
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center px-3 text-center text-xs text-(--ma-muted)">
                  Sem capa
                </div>
              )}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-xs text-(--ma-muted)">
              {kindLabel}
              {item.cached ? " · cache" : ""}
            </p>

            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-(--ma-muted)">
              {item.creator ? (
                <div>
                  <dt className="sr-only">Criador</dt>
                  <dd>{item.creator}</dd>
                </div>
              ) : null}
              {release ? (
                <div>
                  <dt className="sr-only">Lançamento</dt>
                  <dd>{release}</dd>
                </div>
              ) : null}
              {typeof item.externalRating === "number" ? (
                <div>
                  <dt className="sr-only">Nota externa</dt>
                  <dd className="text-(--ma-ink)">
                    ★ {item.externalRating.toFixed(1)}
                  </dd>
                </div>
              ) : null}
            </dl>

            {item.description ? (
              <p className="mt-4 text-sm leading-relaxed text-(--ma-ink)">
                {item.description}
              </p>
            ) : (
              <p className="mt-4 text-sm italic text-(--ma-muted)">
                Sem sinopse disponível.
              </p>
            )}
          </div>
        </div>

        {isYoutube ? (
          <div className="border-t border-(--ma-line-soft) p-4">
            <YoutubeEmbed videoId={item.externalId} title={item.title} />
          </div>
        ) : null}
      </article>

      <div className="mt-3">
        <ShelfControls item={item} />
      </div>

      <div className="mt-3">
        <ReviewsSection item={item} />
      </div>
    </PortalFrame>
  );
}
