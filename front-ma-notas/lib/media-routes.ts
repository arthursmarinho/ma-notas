import type { MediaType } from "@/app/interfaces/search.interface";

export function mediaDetailHref(
  type: MediaType,
  externalId: string,
): string {
  const id = encodeURIComponent(externalId);

  switch (type) {
    case "BOOK":
      return `/book/${id}`;
    case "MOVIE":
      return `/movie/${id}`;
    case "SERIES":
      return `/movie/${id}?kind=series`;
    case "MUSIC_ALBUM":
      return `/music/${id}?kind=album`;
    case "MUSIC_TRACK":
      return `/music/${id}?kind=track`;
    case "YOUTUBE":
      return `/youtube/${id}`;
  }
}

export function mediaTypeLabel(type: MediaType): string {
  switch (type) {
    case "BOOK":
      return "Livro";
    case "MOVIE":
      return "Filme";
    case "SERIES":
      return "Série";
    case "MUSIC_ALBUM":
      return "Álbum";
    case "MUSIC_TRACK":
      return "Faixa";
    case "YOUTUBE":
      return "YouTube";
  }
}
