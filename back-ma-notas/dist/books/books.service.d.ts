import { ConfigService } from '@nestjs/config';
import { MediaCacheService } from '../common/media-cache.service.js';
import { type MediaDetailResponse } from '../common/media.types.js';
import { GetBookDto } from './dto/get-book.dto.js';
export declare class BooksService {
    private readonly configService;
    private readonly mediaCache;
    constructor(configService: ConfigService, mediaCache: MediaCacheService);
    searchBook(data: GetBookDto): Promise<any>;
    getById(externalId: string): Promise<MediaDetailResponse>;
    private fetchBookDetail;
}
