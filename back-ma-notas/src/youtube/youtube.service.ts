import { Injectable } from '@nestjs/common';
import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';

@Injectable()
export class YoutubeService {
  async searchVideo(query: GetYoutubeVideoDto) {
    const apiKey = process.env.GOOGLE_API_KEY;
    const encodedQuery = encodeURIComponent(query.title);

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${apiKey}`,
    );

    const data = await response.json();

    return data;
  }
}
