import { MediaType } from './media.types.js';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p/w500';
function toHttps(url) {
    if (!url) {
        return null;
    }
    return url.replace(/^http:\/\//i, 'https://');
}
export function normalizeBookDetail(volume) {
    if (!volume.id || !volume.volumeInfo?.title) {
        return null;
    }
    const info = volume.volumeInfo;
    return {
        type: MediaType.BOOK,
        externalId: volume.id,
        title: info.title,
        description: info.description ?? null,
        imageUrl: toHttps(info.imageLinks?.thumbnail ?? info.imageLinks?.smallThumbnail),
        creator: info.authors?.join(', ') ?? null,
        releaseDate: info.publishedDate ?? null,
        externalRating: info.averageRating ?? null,
    };
}
export function normalizeMovieDetail(movie) {
    if (movie.id == null || !movie.title) {
        return null;
    }
    const director = movie.credits?.crew?.find((member) => member.job === 'Director')?.name;
    return {
        type: MediaType.MOVIE,
        externalId: String(movie.id),
        title: movie.title,
        description: movie.overview ?? null,
        imageUrl: movie.poster_path
            ? `${TMDB_IMAGE_BASE}${movie.poster_path}`
            : null,
        creator: director ?? null,
        releaseDate: movie.release_date ?? null,
        externalRating: movie.vote_average ?? null,
    };
}
export function normalizeSeriesDetail(show) {
    if (show.id == null || !show.name) {
        return null;
    }
    return {
        type: MediaType.SERIES,
        externalId: String(show.id),
        title: show.name,
        description: show.overview ?? null,
        imageUrl: show.poster_path
            ? `${TMDB_IMAGE_BASE}${show.poster_path}`
            : null,
        creator: show.created_by
            ?.map((person) => person.name)
            .filter((name) => Boolean(name))
            .join(', ') || null,
        releaseDate: show.first_air_date ?? null,
        externalRating: show.vote_average ?? null,
    };
}
export function normalizeTrackDetail(track) {
    if (track.error || track.id == null || !(track.title || track.title_short)) {
        return null;
    }
    return {
        type: MediaType.MUSIC_TRACK,
        externalId: String(track.id),
        title: track.title ?? track.title_short,
        description: track.album?.title ? `Album: ${track.album.title}` : null,
        imageUrl: track.album?.cover_medium ?? track.album?.cover ?? null,
        creator: track.artist?.name ?? null,
        releaseDate: track.release_date ?? null,
        externalRating: null,
    };
}
export function normalizeAlbumDetail(album) {
    if (album.error || album.id == null || !album.title) {
        return null;
    }
    return {
        type: MediaType.MUSIC_ALBUM,
        externalId: String(album.id),
        title: album.title,
        description: album.label ? `Label: ${album.label}` : null,
        imageUrl: album.cover_medium ?? album.cover ?? null,
        creator: album.artist?.name ?? null,
        releaseDate: album.release_date ?? null,
        externalRating: null,
    };
}
export function normalizeYoutubeDetail(video) {
    if (!video.id || !video.snippet?.title) {
        return null;
    }
    const snippet = video.snippet;
    return {
        type: MediaType.YOUTUBE,
        externalId: video.id,
        title: snippet.title,
        description: snippet.description ?? null,
        imageUrl: snippet.thumbnails?.maxres?.url ??
            snippet.thumbnails?.high?.url ??
            snippet.thumbnails?.medium?.url ??
            snippet.thumbnails?.default?.url ??
            null,
        creator: snippet.channelTitle ?? null,
        releaseDate: snippet.publishedAt ?? null,
        externalRating: null,
    };
}
//# sourceMappingURL=detail.normalizers.js.map