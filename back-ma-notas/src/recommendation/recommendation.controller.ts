import { Controller, Get, Query } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { RecommendationQueryDto } from './dto/recommendation-query.dto.js';
import { RecommendationService } from './recommendation.service.js';

@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly recommendationService: RecommendationService) {}

  @Public()
  @Get()
  recommend(@Query() query: RecommendationQueryDto) {
    return this.recommendationService.recommend(query);
  }
}
