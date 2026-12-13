export declare enum MediaType {
    BOOK = "BOOK",
    MOVIE = "MOVIE",
    SERIES = "SERIES",
    MUSIC_ALBUM = "MUSIC_ALBUM",
    MUSIC_TRACK = "MUSIC_TRACK",
    YOUTUBE = "YOUTUBE"
}
export declare enum ShelfStatus {
    WANT_TO_CONSUME = "WANT_TO_CONSUME",
    IN_PROGRESS = "IN_PROGRESS",
    COMPLETED = "COMPLETED"
}
export type MediaSearchCategory = 'books' | 'movies' | 'music' | 'youtube' | 'all';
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
export type MediaDetailResponse = NormalizedMediaItem & {
    cached: boolean;
};
