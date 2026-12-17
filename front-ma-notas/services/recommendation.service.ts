import type {
  RecommendationCategory,
  RecommendationResponse,
} from "@/app/interfaces/recommendation.interface";
import api from "./api";

export interface RecommendationParams {
  category: RecommendationCategory;
  hour: number;
  lat?: number;
  lon?: number;
  mood?: string;
  rejectedTitle?: string;
  feedback?: string;
}

export async function getRecommendations(
  params: RecommendationParams,
): Promise<RecommendationResponse> {
  const response = await api.get<RecommendationResponse>("/recommendations", {
    params,
  });

  return response.data;
}
