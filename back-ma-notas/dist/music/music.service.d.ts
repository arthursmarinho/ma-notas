import { MediaCacheService } from '../common/media-cache.service.js';
import { type MediaDetailResponse } from '../common/media.types.js';
import { GetMusicDto } from './dto/get-music.dto.js';
export declare class MusicService {
    private readonly mediaCache;
    constructor(mediaCache: MediaCacheService);
    searchMusic(data: GetMusicDto): Promise<{
        tracks: any;
        albums: any;
    }>;
    getTrackById(externalId: string): Promise<MediaDetailResponse>;
    getAlbumById(externalId: string): Promise<MediaDetailResponse>;
    private fetchTrackDetail;
    private fetchAlbumDetail;
}
