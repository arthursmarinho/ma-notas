import type { NormalizedMediaItem } from "./search.interface";

export type RecommendationCategory = "movies" | "music" | "books";

export interface WeatherSnapshot {
  temperatureC: number;
  condition: string;
  isDay: boolean;
}

export interface RecommendationContext {
  hour: number;
  weather: WeatherSnapshot | null;
  mood: string | null;
}

export interface Recommendation {
  reason: string;
  item: NormalizedMediaItem;
}

export interface RecommendationResponse {
  category: RecommendationCategory;
  context: RecommendationContext;
  recommendations: Recommendation[];
  cached: boolean;
}
