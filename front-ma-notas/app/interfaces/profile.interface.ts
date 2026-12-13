import type { Review } from "./review.interface";
import type { ShelfEntry } from "./shelf.interface";

export interface ProfileUser {
  id: number;
  username: string;
}

export interface ProfileMonth {
  year: number;
  month: number;
}

export interface ProfileResponse {
  user: ProfileUser;
  monthlyCompletions: number;
  month: ProfileMonth;
  shelves: ShelfEntry[];
  reviews: Review[];
}
