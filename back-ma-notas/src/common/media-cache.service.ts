import { Injectable } from '@nestjs/common';
import { RedisService } from '../redis/redis.service.js';
import {
  type MediaDetailResponse,
  type MediaType,
  type NormalizedMediaItem,
} from './media.types.js';

export const MEDIA_DETAIL_TTL_SECONDS = 600;
const MEDIA_DETAIL_CACHE_PREFIX = 'media:v1';

@Injectable()
export class MediaCacheService {
  constructor(private readonly redis: RedisService) {}

  buildDetailKey(type: MediaType, externalId: string): string {
    return `${MEDIA_DETAIL_CACHE_PREFIX}:${type}:${encodeURIComponent(externalId)}`;
  }

  async getOrFetchDetail(
    type: MediaType,
    externalId: string,
    loader: () => Promise<NormalizedMediaItem>,
  ): Promise<MediaDetailResponse> {
    const cacheKey = this.buildDetailKey(type, externalId);
    const cached = await this.redis.getJson<NormalizedMediaItem>(cacheKey);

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
}
