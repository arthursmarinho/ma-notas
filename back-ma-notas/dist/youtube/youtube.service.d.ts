import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';
export declare class YoutubeService {
    searchVideo(query: GetYoutubeVideoDto): Promise<any>;
}
