import { Body, Controller, Post } from '@nestjs/common';
import { MusicService } from './music.service.js';
import { GetMusicDto } from './dto/get-music.dto.js';

@Controller('music')
export class MusicController {
  constructor(private readonly musicService: MusicService) {}

  @Post('search')
  SearchMusic(@Body() getMusicDto: GetMusicDto) {
    return this.musicService.searchMusic(getMusicDto);
  }
}
