import { Module } from '@nestjs/common';
import { SearchModule } from '../search/search.module.js';
import { GeminiService } from './gemini.service.js';
import { RecommendationController } from './recommendation.controller.js';
import { RecommendationService } from './recommendation.service.js';
import { WeatherService } from './weather.service.js';

@Module({
  imports: [SearchModule],
  controllers: [RecommendationController],
  providers: [RecommendationService, WeatherService, GeminiService],
})
export class RecommendationModule {}
