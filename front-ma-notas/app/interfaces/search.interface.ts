export type MediaType =
  | "BOOK"
  | "MOVIE"
  | "SERIES"
  | "MUSIC_ALBUM"
  | "MUSIC_TRACK"
  | "YOUTUBE";

export type MediaSearchCategory =
  | "books"
  | "movies"
  | "music"
  | "youtube"
  | "all";

export interface NormalizedMediaItem {
  type: MediaType;
  externalId: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  creator?: string | null;
  releaseDate?: string | null;
  externalRating?: number | null;
}

export interface MediaSearchResponse {
  query: string;
  category: MediaSearchCategory;
  results: NormalizedMediaItem[];
  cached: boolean;
  providerErrors: string[];
}

/** Detail payload = normalized item + cache flag (synopsis maps to description). */
export type MediaDetailResponse = NormalizedMediaItem & {
  cached: boolean;
};
