import { createHash } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { MediaType } from '../common/media.types.js';
import { RedisService } from '../redis/redis.service.js';
import { SearchService } from '../search/search.service.js';
import { RecommendationQueryDto } from './dto/recommendation-query.dto.js';
import { GeminiService } from './gemini.service.js';
import type {
  AiSuggestion,
  Recommendation,
  RecommendationCategory,
  RecommendationContext,
  RecommendationRefinement,
  RecommendationResponse,
} from './recommendation.types.js';
import { WeatherService } from './weather.service.js';

const RECOMMENDATION_CACHE_TTL_SECONDS = 1800;
const RECOMMENDATION_CACHE_PREFIX = 'recommendation:v3';

const PREFERRED_TYPES: Record<RecommendationCategory, MediaType[]> = {
  music: [MediaType.MUSIC_TRACK, MediaType.MUSIC_ALBUM],
  movies: [MediaType.MOVIE, MediaType.SERIES],
  books: [MediaType.BOOK],
};

@Injectable()
export class RecommendationService {
  constructor(
    private readonly redis: RedisService,
    private readonly weather: WeatherService,
    private readonly gemini: GeminiService,
    private readonly search: SearchService,
  ) {}

  async recommend(
    query: RecommendationQueryDto,
  ): Promise<RecommendationResponse> {
    const { lat, lon, category } = query;
    const weather =
      lat !== undefined && lon !== undefined
        ? await this.weather.getCurrent(lat, lon)
        : null;
    const context: RecommendationContext = {
      hour: query.hour,
      weather,
      mood: query.mood || null,
    };

    const refinement: RecommendationRefinement | null = query.rejectedTitle
      ? { rejectedTitle: query.rejectedTitle, feedback: query.feedback || null }
      : null;

    const cacheKey = this.buildCacheKey(category, context, refinement);
    const cached = await this.redis.getJson<RecommendationResponse>(cacheKey);
    if (cached) {
      return { ...cached, cached: true };
    }

    const suggestions = await this.gemini.suggest(
      category,
      context,
      refinement,
    );
    const resolved = await Promise.all(
      suggestions.map((suggestion) => this.resolve(category, suggestion)),
    );

    const response: RecommendationResponse = {
      category,
      context,
      recommendations: this.dedupe(
        resolved.filter(
          (item): item is Recommendation =>
            item !== null && !this.isRejected(item, refinement),
        ),
      ),
      cached: false,
    };

    if (response.recommendations.length > 0) {
      await this.redis.setJson(
        cacheKey,
        response,
        RECOMMENDATION_CACHE_TTL_SECONDS,
      );
    }

    return response;
  }

  private async resolve(
    category: RecommendationCategory,
    suggestion: AiSuggestion,
  ): Promise<Recommendation | null> {
    const result = await this.search
      .search(`${suggestion.title} ${suggestion.creator}`, category)
      .catch(() => null);

    const results = result?.results ?? [];
    const item = PREFERRED_TYPES[category]
      .map((type) => results.find((candidate) => candidate.type === type))
      .find((candidate) => candidate !== undefined);

    return item ? { reason: suggestion.reason, item } : null;
  }

  private isRejected(
    recommendation: Recommendation,
    refinement: RecommendationRefinement | null,
  ): boolean {
    if (!refinement) return false;
    const normalize = (text: string) => text.trim().toLocaleLowerCase('pt-BR');
    return (
      normalize(recommendation.item.title) ===
      normalize(refinement.rejectedTitle)
    );
  }

  private dedupe(recommendations: Recommendation[]): Recommendation[] {
    const seen = new Set<string>();
    return recommendations.filter(({ item }) => {
      const key = `${item.type}:${item.externalId}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  private buildCacheKey(
    category: RecommendationCategory,
    context: RecommendationContext,
    refinement: RecommendationRefinement | null,
  ): string {
    const weatherKey = context.weather
      ? `${Math.round(context.weather.temperatureC / 3) * 3}:${context.weather.condition}`
      : 'unknown';
    const personalization = [
      context.mood,
      refinement?.rejectedTitle,
      refinement?.feedback,
    ]
      .map((part) => part?.toLocaleLowerCase('pt-BR') ?? '')
      .join('|');
    const moodKey = personalization.replace(/\|/g, '')
      ? createHash('sha1').update(personalization).digest('hex').slice(0, 12)
      : 'none';
    return `${RECOMMENDATION_CACHE_PREFIX}:${category}:${context.hour}:${encodeURIComponent(weatherKey)}:${moodKey}`;
  }
}
