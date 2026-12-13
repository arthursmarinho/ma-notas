export type ShelfMediaItemSummary = {
    id: number;
    type: 'BOOK' | 'MOVIE' | 'SERIES' | 'MUSIC_ALBUM' | 'MUSIC_TRACK' | 'YOUTUBE';
    externalId: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    creator: string | null;
    releaseDate: string | null;
    externalRating: number | null;
};
export type ShelfEntryResponse = {
    id: number;
    status: 'WANT_TO_CONSUME' | 'IN_PROGRESS' | 'COMPLETED';
    completedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    mediaItem: ShelfMediaItemSummary;
};
