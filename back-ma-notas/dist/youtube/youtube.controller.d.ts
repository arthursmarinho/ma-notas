import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';
import { YoutubeService } from './youtube.service.js';
export declare class YoutubeController {
    private readonly youtubeService;
    constructor(youtubeService: YoutubeService);
    searchVideo(getYoutubeVideo: GetYoutubeVideoDto): Promise<any>;
    getById(id: string): Promise<import("../common/media.types.js").MediaDetailResponse>;
}
