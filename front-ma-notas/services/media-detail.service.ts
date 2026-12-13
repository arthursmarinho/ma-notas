import type { MediaDetailResponse } from "@/app/interfaces/search.interface";
import { ApiHttpError, getApiBaseUrl } from "@/lib/api";

async function fetchMediaDetail(path: string): Promise<MediaDetailResponse> {
  const response = await fetch(`${getApiBaseUrl()}${path}`, {
    headers: { Accept: "application/json" },
    next: { revalidate: 120 },
  });

  if (response.status === 404) {
    throw new ApiHttpError(404, "Mídia não encontrada");
  }

  if (!response.ok) {
    throw new ApiHttpError(
      response.status,
      `Falha ao carregar detalhes (${response.status})`,
    );
  }

  return (await response.json()) as MediaDetailResponse;
}

export function getBookDetail(id: string): Promise<MediaDetailResponse> {
  return fetchMediaDetail(`/books/${encodeURIComponent(id)}`);
}

export function getMovieDetail(id: string): Promise<MediaDetailResponse> {
  return fetchMediaDetail(`/movie/${encodeURIComponent(id)}`);
}

export function getSeriesDetail(id: string): Promise<MediaDetailResponse> {
  return fetchMediaDetail(`/movie/tv/${encodeURIComponent(id)}`);
}

export function getMusicAlbumDetail(id: string): Promise<MediaDetailResponse> {
  return fetchMediaDetail(`/music/album/${encodeURIComponent(id)}`);
}

export function getMusicTrackDetail(id: string): Promise<MediaDetailResponse> {
  return fetchMediaDetail(`/music/track/${encodeURIComponent(id)}`);
}

export function getYoutubeDetail(id: string): Promise<MediaDetailResponse> {
  return fetchMediaDetail(`/youtube/${encodeURIComponent(id)}`);
}

export type MusicKind = "album" | "track";

export function getMusicDetail(
  id: string,
  kind: MusicKind,
): Promise<MediaDetailResponse> {
  return kind === "track" ? getMusicTrackDetail(id) : getMusicAlbumDetail(id);
}

export function getMovieOrSeriesDetail(
  id: string,
  kind?: string,
): Promise<MediaDetailResponse> {
  return kind === "series" ? getSeriesDetail(id) : getMovieDetail(id);
}
