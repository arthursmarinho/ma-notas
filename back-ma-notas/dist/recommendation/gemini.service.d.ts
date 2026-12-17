import { ConfigService } from '@nestjs/config';
import type { AiSuggestion, RecommendationCategory, RecommendationContext, RecommendationRefinement } from './recommendation.types.js';
export declare class GeminiService {
    private readonly configService;
    private readonly logger;
    constructor(configService: ConfigService);
    suggest(category: RecommendationCategory, context: RecommendationContext, refinement: RecommendationRefinement | null): Promise<AiSuggestion[]>;
}
