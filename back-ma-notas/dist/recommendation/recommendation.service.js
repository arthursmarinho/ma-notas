var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { createHash } from 'node:crypto';
import { Injectable } from '@nestjs/common';
import { MediaType } from '../common/media.types.js';
import { RedisService } from '../redis/redis.service.js';
import { SearchService } from '../search/search.service.js';
import { GeminiService } from './gemini.service.js';
import { WeatherService } from './weather.service.js';
const RECOMMENDATION_CACHE_TTL_SECONDS = 1800;
const RECOMMENDATION_CACHE_PREFIX = 'recommendation:v3';
const PREFERRED_TYPES = {
    music: [MediaType.MUSIC_TRACK, MediaType.MUSIC_ALBUM],
    movies: [MediaType.MOVIE, MediaType.SERIES],
    books: [MediaType.BOOK],
};
let RecommendationService = class RecommendationService {
    redis;
    weather;
    gemini;
    search;
    constructor(redis, weather, gemini, search) {
        this.redis = redis;
        this.weather = weather;
        this.gemini = gemini;
        this.search = search;
    }
    async recommend(query) {
        const { lat, lon, category } = query;
        const weather = lat !== undefined && lon !== undefined
            ? await this.weather.getCurrent(lat, lon)
            : null;
        const context = {
            hour: query.hour,
            weather,
            mood: query.mood || null,
        };
        const refinement = query.rejectedTitle
            ? { rejectedTitle: query.rejectedTitle, feedback: query.feedback || null }
            : null;
        const cacheKey = this.buildCacheKey(category, context, refinement);
        const cached = await this.redis.getJson(cacheKey);
        if (cached) {
            return { ...cached, cached: true };
        }
        const suggestions = await this.gemini.suggest(category, context, refinement);
        const resolved = await Promise.all(suggestions.map((suggestion) => this.resolve(category, suggestion)));
        const response = {
            category,
            context,
            recommendations: this.dedupe(resolved.filter((item) => item !== null && !this.isRejected(item, refinement))),
            cached: false,
        };
        if (response.recommendations.length > 0) {
            await this.redis.setJson(cacheKey, response, RECOMMENDATION_CACHE_TTL_SECONDS);
        }
        return response;
    }
    async resolve(category, suggestion) {
        const result = await this.search
            .search(`${suggestion.title} ${suggestion.creator}`, category)
            .catch(() => null);
        const results = result?.results ?? [];
        const item = PREFERRED_TYPES[category]
            .map((type) => results.find((candidate) => candidate.type === type))
            .find((candidate) => candidate !== undefined);
        return item ? { reason: suggestion.reason, item } : null;
    }
    isRejected(recommendation, refinement) {
        if (!refinement)
            return false;
        const normalize = (text) => text.trim().toLocaleLowerCase('pt-BR');
        return (normalize(recommendation.item.title) ===
            normalize(refinement.rejectedTitle));
    }
    dedupe(recommendations) {
        const seen = new Set();
        return recommendations.filter(({ item }) => {
            const key = `${item.type}:${item.externalId}`;
            if (seen.has(key))
                return false;
            seen.add(key);
            return true;
        });
    }
    buildCacheKey(category, context, refinement) {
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
};
RecommendationService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [RedisService,
        WeatherService,
        GeminiService,
        SearchService])
], RecommendationService);
export { RecommendationService };
//# sourceMappingURL=recommendation.service.js.map