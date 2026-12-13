import { type NormalizedMediaItem } from './media.types.js';
export declare function normalizeBookDetail(volume: {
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
}): NormalizedMediaItem | null;
export declare function normalizeMovieDetail(movie: {
    id?: number;
    title?: string;
    overview?: string;
    poster_path?: string | null;
    release_date?: string;
    vote_average?: number;
    credits?: {
        crew?: Array<{
            job?: string;
            name?: string;
        }>;
    };
}): NormalizedMediaItem | null;
export declare function normalizeSeriesDetail(show: {
    id?: number;
    name?: string;
    overview?: string;
    poster_path?: string | null;
    first_air_date?: string;
    vote_average?: number;
    created_by?: Array<{
        name?: string;
    }>;
}): NormalizedMediaItem | null;
export declare function normalizeTrackDetail(track: {
    id?: number;
    title?: string;
    title_short?: string;
    artist?: {
        name?: string;
    };
    album?: {
        cover_medium?: string;
        cover?: string;
        title?: string;
    };
    release_date?: string;
    error?: unknown;
}): NormalizedMediaItem | null;
export declare function normalizeAlbumDetail(album: {
    id?: number;
    title?: string;
    cover_medium?: string;
    cover?: string;
    artist?: {
        name?: string;
    };
    release_date?: string;
    label?: string;
    error?: unknown;
}): NormalizedMediaItem | null;
export declare function normalizeYoutubeDetail(video: {
    id?: string;
    snippet?: {
        title?: string;
        description?: string;
        channelTitle?: string;
        publishedAt?: string;
        thumbnails?: {
            medium?: {
                url?: string;
            };
            high?: {
                url?: string;
            };
            maxres?: {
                url?: string;
            };
            default?: {
                url?: string;
            };
        };
    };
    statistics?: {
        viewCount?: string;
        likeCount?: string;
    };
}): NormalizedMediaItem | null;
