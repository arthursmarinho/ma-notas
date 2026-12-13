import { MediaType, } from '../common/media.types.js';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
function toHttps(url) {
    if (!url) {
        return null;
    }
    return url.replace(/^http:\/\//i, 'https://');
}
function asArray(items) {
    return Array.isArray(items) ? items : [];
}
export function normalizeBooks(items, limit) {
    return asArray(items)
        .filter((item) => item.id && item.volumeInfo?.title)
        .slice(0, limit)
        .map((item) => {
        const info = item.volumeInfo;
        return {
            type: MediaType.BOOK,
            externalId: item.id,
            title: info.title,
            description: info.description ?? null,
            imageUrl: toHttps(info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail),
            creator: info.authors?.join(', ') ?? null,
            releaseDate: info.publishedDate ?? null,
            externalRating: info.averageRating ?? null,
        };
    });
}
export function normalizeMovies(items, limit) {
    return asArray(items)
        .filter((item) => item.id != null && item.title)
        .slice(0, limit)
        .map((item) => ({
        type: MediaType.MOVIE,
        externalId: String(item.id),
        title: item.title,
        description: item.overview ?? null,
        imageUrl: item.poster_path
            ? `${TMDB_IMAGE_BASE}${item.poster_path}`
            : null,
        creator: null,
        releaseDate: item.release_date ?? null,
        externalRating: item.vote_average ?? null,
    }));
}
export function normalizeSeries(items, limit) {
    return asArray(items)
        .filter((item) => item.id != null && item.name)
        .slice(0, limit)
        .map((item) => ({
        type: MediaType.SERIES,
        externalId: String(item.id),
        title: item.name,
        description: item.overview ?? null,
        imageUrl: item.poster_path
            ? `${TMDB_IMAGE_BASE}${item.poster_path}`
            : null,
        creator: null,
        releaseDate: item.first_air_date ?? null,
        externalRating: item.vote_average ?? null,
    }));
}
export function normalizeTracks(items, limit) {
    return asArray(items)
        .filter((item) => item.id != null && (item.title || item.title_short))
        .slice(0, limit)
        .map((item) => ({
        type: MediaType.MUSIC_TRACK,
        externalId: String(item.id),
        title: item.title ?? item.title_short,
        description: null,
        imageUrl: item.album?.cover_medium ?? item.album?.cover ?? null,
        creator: item.artist?.name ?? null,
        releaseDate: item.release_date ?? null,
        externalRating: null,
    }));
}
export function normalizeAlbums(items, limit) {
    return asArray(items)
        .filter((item) => item.id != null && item.title)
        .slice(0, limit)
        .map((item) => ({
        type: MediaType.MUSIC_ALBUM,
        externalId: String(item.id),
        title: item.title,
        description: null,
        imageUrl: item.cover_medium ?? item.cover ?? null,
        creator: item.artist?.name ?? null,
        releaseDate: item.release_date ?? null,
        externalRating: null,
    }));
}
export function normalizeYoutube(items, limit) {
    return asArray(items)
        .filter((item) => item.id?.videoId && item.snippet?.title)
        .slice(0, limit)
        .map((item) => {
        const snippet = item.snippet;
        return {
            type: MediaType.YOUTUBE,
            externalId: item.id.videoId,
            title: snippet.title,
            description: snippet.description ?? null,
            imageUrl: snippet.thumbnails?.medium?.url ??
                snippet.thumbnails?.high?.url ??
                snippet.thumbnails?.default?.url ??
                null,
            creator: snippet.channelTitle ?? null,
            releaseDate: snippet.publishedAt ?? null,
            externalRating: null,
        };
    });
}
//# sourceMappingURL=search.normalizers.js.map