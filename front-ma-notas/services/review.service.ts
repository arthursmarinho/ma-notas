import type { MediaType } from "@/app/interfaces/search.interface";
import type {
  CreateReviewPayload,
  Review,
  UpdateReviewPayload,
} from "@/app/interfaces/review.interface";
import api from "./api";

export async function listReviewsForMedia(
  type: MediaType,
  externalId: string,
): Promise<Review[]> {
  const response = await api.get<Review[]>("/review", {
    params: { type, externalId },
  });
  return response.data;
}

export async function listLastReviewed() {
  const response = await api.get<Review[]>("/review/last-rewiewed");
  return response.data;
}

export async function createReview(
  payload: CreateReviewPayload,
): Promise<Review> {
  const response = await api.post<Review>("/review", payload);
  return response.data;
}

export async function updateReview(
  id: number,
  payload: UpdateReviewPayload,
): Promise<Review> {
  const response = await api.put<Review>(`/review/${id}`, payload);
  return response.data;
}

export async function deleteReview(id: number): Promise<void> {
  await api.delete(`/review/${id}`);
}
