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

      <article className="border border-[#999] bg-white shadow-[2px_2px_8px_rgba(0,0,0,0.15)]">
        <header className="border-b border-black bg-black px-3 py-2">
          <h1 className="font-serif text-base text-white sm:text-lg">
            {item.title}
          </h1>
        </header>

        <div className="flex flex-col gap-6 p-4 sm:flex-row sm:gap-8">
          {!isYoutube && (
            <div className="relative mx-auto aspect-2/3 w-40 shrink-0 overflow-hidden border border-[#999] bg-[#eee] sm:mx-0 sm:w-44">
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
                <div className="flex h-full items-center justify-center px-3 text-center text-xs text-[#555]">
                  Sem capa
                </div>
              )}
            </div>
          )}

          <div className="min-w-0 flex-1">
            <p className="text-xs text-[#555]">
              {kindLabel}
              {item.cached ? " · cache" : ""}
            </p>

            <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-[#555]">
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
                  <dd className="text-black">
                    ★ {item.externalRating.toFixed(1)}
                  </dd>
                </div>
              ) : null}
            </dl>

            {item.description ? (
              <p className="mt-4 text-sm leading-relaxed text-black">
                {item.description}
              </p>
            ) : (
              <p className="mt-4 text-sm italic text-[#555]">
                Sem sinopse disponível.
              </p>
            )}
          </div>
        </div>

        {isYoutube ? (
          <div className="border-t border-[#ccc] p-4">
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
