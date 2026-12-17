import type { NormalizedMediaItem } from '../common/media.types.js';
export type RecommendationCategory = 'books' | 'movies' | 'music';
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
export interface RecommendationRefinement {
    rejectedTitle: string;
    feedback: string | null;
}
export interface AiSuggestion {
    title: string;
    creator: string;
    reason: string;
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
