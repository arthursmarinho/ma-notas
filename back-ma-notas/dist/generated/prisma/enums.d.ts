export declare const MediaType: {
    readonly BOOK: "BOOK";
    readonly MOVIE: "MOVIE";
    readonly SERIES: "SERIES";
    readonly MUSIC_ALBUM: "MUSIC_ALBUM";
    readonly MUSIC_TRACK: "MUSIC_TRACK";
    readonly YOUTUBE: "YOUTUBE";
};
export type MediaType = (typeof MediaType)[keyof typeof MediaType];
export declare const ShelfStatus: {
    readonly WANT_TO_CONSUME: "WANT_TO_CONSUME";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly COMPLETED: "COMPLETED";
};
export type ShelfStatus = (typeof ShelfStatus)[keyof typeof ShelfStatus];
