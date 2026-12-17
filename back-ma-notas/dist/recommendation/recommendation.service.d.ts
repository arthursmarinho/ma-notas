import { RedisService } from '../redis/redis.service.js';
import { SearchService } from '../search/search.service.js';
import { RecommendationQueryDto } from './dto/recommendation-query.dto.js';
import { GeminiService } from './gemini.service.js';
import type { RecommendationResponse } from './recommendation.types.js';
import { WeatherService } from './weather.service.js';
export declare class RecommendationService {
    private readonly redis;
    private readonly weather;
    private readonly gemini;
    private readonly search;
    constructor(redis: RedisService, weather: WeatherService, gemini: GeminiService, search: SearchService);
    recommend(query: RecommendationQueryDto): Promise<RecommendationResponse>;
    private resolve;
    private isRejected;
    private dedupe;
    private buildCacheKey;
}
