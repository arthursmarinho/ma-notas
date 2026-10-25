import { MusicService } from './music.service.js';
import { GetMusicDto } from './dto/get-music.dto.js';
export declare class MusicController {
    private readonly musicService;
    constructor(musicService: MusicService);
    SearchMusic(getMusicDto: GetMusicDto): Promise<{
        tracks: any;
        albums: any;
    }>;
}
