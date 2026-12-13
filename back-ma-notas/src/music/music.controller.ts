import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { GetMusicDto } from './dto/get-music.dto.js';
import { MusicService } from './music.service.js';

@Controller('music')
export class MusicController {
  constructor(private readonly musicService: MusicService) {}

  @Post('search')
  searchMusic(@Body() getMusicDto: GetMusicDto) {
    return this.musicService.searchMusic(getMusicDto);
  }

  @Public()
  @Get('album/:id')
  getAlbumById(@Param('id') id: string) {
    return this.musicService.getAlbumById(id);
  }

  @Public()
  @Get('track/:id')
  getTrackById(@Param('id') id: string) {
    return this.musicService.getTrackById(id);
  }
}
