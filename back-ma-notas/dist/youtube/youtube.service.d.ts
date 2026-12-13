import { ConfigService } from '@nestjs/config';
import { MediaCacheService } from '../common/media-cache.service.js';
import { type MediaDetailResponse } from '../common/media.types.js';
import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';
export declare class YoutubeService {
    private readonly configService;
    private readonly mediaCache;
    constructor(configService: ConfigService, mediaCache: MediaCacheService);
    searchVideo(query: GetYoutubeVideoDto): Promise<any>;
    getById(externalId: string): Promise<MediaDetailResponse>;
    private fetchVideoDetail;
}
