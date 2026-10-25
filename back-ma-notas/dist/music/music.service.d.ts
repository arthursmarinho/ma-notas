import { GetMusicDto } from './dto/get-music.dto.js';
export declare class MusicService {
    searchMusic(data: GetMusicDto): Promise<{
        tracks: any;
        albums: any;
    }>;
}
