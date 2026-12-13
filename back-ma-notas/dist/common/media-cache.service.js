var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service.js';
export const MEDIA_DETAIL_TTL_SECONDS = 600;
const MEDIA_DETAIL_CACHE_PREFIX = 'media:v1';
let MediaCacheService = class MediaCacheService {
    redis;
    constructor(redis) {
        this.redis = redis;
    }
    buildDetailKey(type, externalId) {
        return `${MEDIA_DETAIL_CACHE_PREFIX}:${type}:${encodeURIComponent(externalId)}`;
    }
    async getOrFetchDetail(type, externalId, loader) {
        const cacheKey = this.buildDetailKey(type, externalId);
        const cached = await this.redis.getJson(cacheKey);
        if (cached) {
            return {
                ...cached,
                cached: true,
            };
        }
        const item = await loader();
        await this.redis.setJson(cacheKey, item, MEDIA_DETAIL_TTL_SECONDS);
        return {
            ...item,
            cached: false,
        };
    }
};
MediaCacheService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [RedisService])
], MediaCacheService);
export { MediaCacheService };
//# sourceMappingURL=media-cache.service.js.map