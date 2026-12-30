import type { MediaType } from "./search.interface";

export interface ReviewUser {
  id: number;
  username: string;
}

export interface ReviewMediaItem {
  id: number;
  type: MediaType;
  externalId: string;
  title: string;
  description: string | null;
  imageUrl: string | null;
  creator: string | null;
  releaseDate: string | null;
  externalRating: number | null;
}

export interface Review {
  id: number;
  score: number;
  body: string;
  createdAt: string;
  updatedAt: string;
  user: ReviewUser;
  mediaItem: ReviewMediaItem;
  type: MediaType;
}

export interface CreateReviewPayload {
  type: MediaType;
  externalId: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  creator?: string | null;
  releaseDate?: string | null;
  externalRating?: number | null;
  score: number;
  body: string;
}

export interface UpdateReviewPayload {
  score?: number;
  body?: string;
}
