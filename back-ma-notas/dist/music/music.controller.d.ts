import { GetMusicDto } from './dto/get-music.dto.js';
import { MusicService } from './music.service.js';
export declare class MusicController {
    private readonly musicService;
    constructor(musicService: MusicService);
    searchMusic(getMusicDto: GetMusicDto): Promise<{
        tracks: any;
        albums: any;
    }>;
    getAlbumById(id: string): Promise<import("../common/media.types.js").MediaDetailResponse>;
    getTrackById(id: string): Promise<import("../common/media.types.js").MediaDetailResponse>;
}
