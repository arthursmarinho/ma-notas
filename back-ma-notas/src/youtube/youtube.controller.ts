import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';
import { YoutubeService } from './youtube.service.js';

@Controller('youtube')
export class YoutubeController {
  constructor(private readonly youtubeService: YoutubeService) {}

  @Post('search')
  searchVideo(@Body() getYoutubeVideo: GetYoutubeVideoDto) {
    return this.youtubeService.searchVideo(getYoutubeVideo);
  }

  @Public()
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.youtubeService.getById(id);
  }
}
