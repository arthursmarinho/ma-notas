import { RecommendationQueryDto } from './dto/recommendation-query.dto.js';
import { RecommendationService } from './recommendation.service.js';
export declare class RecommendationController {
    private readonly recommendationService;
    constructor(recommendationService: RecommendationService);
    recommend(query: RecommendationQueryDto): Promise<import("./recommendation.types.js").RecommendationResponse>;
}
