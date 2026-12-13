import type { ReviewResponse } from '../review/review.types.js';
import type { ShelfEntryResponse } from '../shelf/shelf.types.js';
export type ProfileUser = {
    id: number;
    username: string;
};
export type ProfileMonth = {
    year: number;
    month: number;
};
export type ProfileResponse = {
    user: ProfileUser;
    monthlyCompletions: number;
    month: ProfileMonth;
    shelves: ShelfEntryResponse[];
    reviews: ReviewResponse[];
};
