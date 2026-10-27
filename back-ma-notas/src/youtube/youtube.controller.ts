import { Body, Controller, Post } from '@nestjs/common';
import { YoutubeService } from './youtube.service.js';
import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';

@Controller('youtube')
export class YoutubeController {
  constructor(private readonly youtubeService: YoutubeService) {}

  @Post('search')
  getYoutubeVideo(@Body() getYoutubeVideo: GetYoutubeVideoDto) {
    return this.youtubeService.searchVideo(getYoutubeVideo);
  }
}
