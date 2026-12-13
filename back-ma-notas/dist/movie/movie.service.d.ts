import { ConfigService } from '@nestjs/config';
import { MediaCacheService } from '../common/media-cache.service.js';
import { type MediaDetailResponse } from '../common/media.types.js';
import { GetMovieDto } from './dto/get-movie.dto.js';
export declare class MovieService {
    private readonly configService;
    private readonly mediaCache;
    constructor(configService: ConfigService, mediaCache: MediaCacheService);
    searchMovie(data: GetMovieDto): Promise<any>;
    getMovieById(externalId: string): Promise<MediaDetailResponse>;
    getSeriesById(externalId: string): Promise<MediaDetailResponse>;
    private tmdbKey;
    private fetchMovieDetail;
    private fetchSeriesDetail;
}
