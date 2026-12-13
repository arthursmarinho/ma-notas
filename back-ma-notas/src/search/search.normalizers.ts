import {
  MediaType,
  type NormalizedMediaItem,
} from '../common/media.types.js';

const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';

type GoogleBookVolume = {
  id?: string;
  volumeInfo?: {
    title?: string;
    description?: string;
    authors?: string[];
    publishedDate?: string;
    averageRating?: number;
    imageLinks?: {
      thumbnail?: string;
      smallThumbnail?: string;
    };
  };
};

type TmdbMovieResult = {
  id?: number;
  title?: string;
  overview?: string;
  poster_path?: string | null;
  release_date?: string;
  vote_average?: number;
};

type TmdbTvResult = {
  id?: number;
  name?: string;
  overview?: string;
  poster_path?: string | null;
  first_air_date?: string;
  vote_average?: number;
};

type DeezerTrack = {
  id?: number;
  title?: string;
  title_short?: string;
  artist?: { name?: string };
  album?: { cover_medium?: string; cover?: string };
  release_date?: string;
};

type DeezerAlbum = {
  id?: number;
  title?: string;
  cover_medium?: string;
  cover?: string;
  artist?: { name?: string };
  release_date?: string;
};

type YoutubeSearchItem = {
  id?: { videoId?: string };
  snippet?: {
    title?: string;
    description?: string;
    channelTitle?: string;
    publishedAt?: string;
    thumbnails?: {
      medium?: { url?: string };
      high?: { url?: string };
      default?: { url?: string };
    };
  };
};

function toHttps(url: string | undefined | null): string | null {
  if (!url) {
    return null;
  }

  return url.replace(/^http:\/\//i, 'https://');
}

function asArray<T>(items: unknown): T[] {
  return Array.isArray(items) ? (items as T[]) : [];
}

export function normalizeBooks(
  items: unknown,
  limit: number,
): NormalizedMediaItem[] {
  return asArray<GoogleBookVolume>(items)
    .filter((item) => item.id && item.volumeInfo?.title)
    .slice(0, limit)
    .map((item) => {
      const info = item.volumeInfo!;
      return {
        type: MediaType.BOOK,
        externalId: item.id!,
        title: info.title!,
        description: info.description ?? null,
        imageUrl: toHttps(
          info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail,
        ),
        creator: info.authors?.join(', ') ?? null,
        releaseDate: info.publishedDate ?? null,
        externalRating: info.averageRating ?? null,
      };
    });
}

export function normalizeMovies(
  items: unknown,
  limit: number,
): NormalizedMediaItem[] {
  return asArray<TmdbMovieResult>(items)
    .filter((item) => item.id != null && item.title)
    .slice(0, limit)
    .map((item) => ({
      type: MediaType.MOVIE,
      externalId: String(item.id),
      title: item.title!,
      description: item.overview ?? null,
      imageUrl: item.poster_path
        ? `${TMDB_IMAGE_BASE}${item.poster_path}`
        : null,
      creator: null,
      releaseDate: item.release_date ?? null,
      externalRating: item.vote_average ?? null,
    }));
}

export function normalizeSeries(
  items: unknown,
  limit: number,
): NormalizedMediaItem[] {
  return asArray<TmdbTvResult>(items)
    .filter((item) => item.id != null && item.name)
    .slice(0, limit)
    .map((item) => ({
      type: MediaType.SERIES,
      externalId: String(item.id),
      title: item.name!,
      description: item.overview ?? null,
      imageUrl: item.poster_path
        ? `${TMDB_IMAGE_BASE}${item.poster_path}`
        : null,
      creator: null,
      releaseDate: item.first_air_date ?? null,
      externalRating: item.vote_average ?? null,
    }));
}

export function normalizeTracks(
  items: unknown,
  limit: number,
): NormalizedMediaItem[] {
  return asArray<DeezerTrack>(items)
    .filter((item) => item.id != null && (item.title || item.title_short))
    .slice(0, limit)
    .map((item) => ({
      type: MediaType.MUSIC_TRACK,
      externalId: String(item.id),
      title: item.title ?? item.title_short!,
      description: null,
      imageUrl: item.album?.cover_medium ?? item.album?.cover ?? null,
      creator: item.artist?.name ?? null,
      releaseDate: item.release_date ?? null,
      externalRating: null,
    }));
}

export function normalizeAlbums(
  items: unknown,
  limit: number,
): NormalizedMediaItem[] {
  return asArray<DeezerAlbum>(items)
    .filter((item) => item.id != null && item.title)
    .slice(0, limit)
    .map((item) => ({
      type: MediaType.MUSIC_ALBUM,
      externalId: String(item.id),
      title: item.title!,
      description: null,
      imageUrl: item.cover_medium ?? item.cover ?? null,
      creator: item.artist?.name ?? null,
      releaseDate: item.release_date ?? null,
      externalRating: null,
    }));
}

export function normalizeYoutube(
  items: unknown,
  limit: number,
): NormalizedMediaItem[] {
  return asArray<YoutubeSearchItem>(items)
    .filter((item) => item.id?.videoId && item.snippet?.title)
    .slice(0, limit)
    .map((item) => {
      const snippet = item.snippet!;
      return {
        type: MediaType.YOUTUBE,
        externalId: item.id!.videoId!,
        title: snippet.title!,
        description: snippet.description ?? null,
        imageUrl:
          snippet.thumbnails?.medium?.url ??
          snippet.thumbnails?.high?.url ??
          snippet.thumbnails?.default?.url ??
          null,
        creator: snippet.channelTitle ?? null,
        releaseDate: snippet.publishedAt ?? null,
        externalRating: null,
      };
    });
}
