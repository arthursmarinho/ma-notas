import Image from "next/image";
import Link from "next/link";
import type { NormalizedMediaItem } from "@/app/interfaces/search.interface";
import { mediaDetailHref, mediaTypeLabel } from "@/lib/media-routes";

type SearchResultCardProps = {
  item: NormalizedMediaItem;
};

export default function SearchResultCard({ item }: SearchResultCardProps) {
  const href = mediaDetailHref(item.type, item.externalId);
  const label = mediaTypeLabel(item.type);

  return (
    <Link
      href={href}
      className="group flex gap-3 border border-transparent p-2 no-underline hover:bg-(--ma-accent-soft) focus-visible:outline focus-visible:outline-2 focus-visible:outline-(--ma-accent)"
    >
      <div className="relative h-16 w-12 shrink-0 overflow-hidden border border-(--ma-line-soft) bg-(--ma-surface-alt)">
        {item.imageUrl ? (
          <Image
            src={item.imageUrl}
            alt=""
            fill
            sizes="48px"
            className="object-cover"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-[10px] text-(--ma-muted)">
            —
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-bold text-(--ma-accent) underline">
          {item.title}
        </p>
        <p className="mt-0.5 truncate text-xs text-(--ma-muted) no-underline">
          {label}
          {item.creator ? ` · ${item.creator}` : ""}
          {item.releaseDate ? ` · ${item.releaseDate.slice(0, 4)}` : ""}
        </p>
      </div>
    </Link>
  );
}
