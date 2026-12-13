import { RedisService } from '../redis/redis.service.js';
import { type MediaDetailResponse, type MediaType, type NormalizedMediaItem } from './media.types.js';
export declare const MEDIA_DETAIL_TTL_SECONDS = 600;
export declare class MediaCacheService {
    private readonly redis;
    constructor(redis: RedisService);
    buildDetailKey(type: MediaType, externalId: string): string;
    getOrFetchDetail(type: MediaType, externalId: string, loader: () => Promise<NormalizedMediaItem>): Promise<MediaDetailResponse>;
}
