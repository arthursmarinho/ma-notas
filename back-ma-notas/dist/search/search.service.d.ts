import { ConfigService } from '@nestjs/config';
import { type MediaSearchCategory, type MediaSearchResponse } from '../common/media.types.js';
import { RedisService } from '../redis/redis.service.js';
export declare class SearchService {
    private readonly redis;
    private readonly configService;
    private readonly logger;
    constructor(redis: RedisService, configService: ConfigService);
    search(query: string, type?: MediaSearchCategory): Promise<MediaSearchResponse>;
    private buildCacheKey;
    private fetchProviders;
    private searchBooks;
    private searchMovies;
    private searchSeries;
    private searchTracks;
    private searchAlbums;
    private searchYoutube;
    private fetchJson;
}
