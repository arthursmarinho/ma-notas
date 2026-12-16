import type { RecommendationCategory } from '../recommendation.types.js';
export declare const MOOD_MAX_LENGTH = 140;
export declare class RecommendationQueryDto {
    category: RecommendationCategory;
    hour: number;
    lat?: number;
    lon?: number;
    mood?: string;
}
