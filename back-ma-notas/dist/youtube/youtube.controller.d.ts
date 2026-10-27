import { YoutubeService } from './youtube.service.js';
import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';
export declare class YoutubeController {
    private readonly youtubeService;
    constructor(youtubeService: YoutubeService);
    getYoutubeVideo(getYoutubeVideo: GetYoutubeVideoDto): Promise<any>;
}
