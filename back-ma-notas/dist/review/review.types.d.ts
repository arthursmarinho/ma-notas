export type ReviewUserSummary = {
    id: number;
    username: string;
};
export type ReviewMediaSummary = {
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
export type ReviewResponse = {
    id: number;
    score: number;
    body: string;
    createdAt: Date;
    updatedAt: Date;
    user: ReviewUserSummary;
    mediaItem: ReviewMediaSummary;
};
