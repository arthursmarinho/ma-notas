import { Injectable } from '@nestjs/common';
import { GetMusicDto } from './dto/get-music.dto.js';

@Injectable()
export class MusicService {
  async searchMusic(data: GetMusicDto) {
    const encodedQuery = encodeURIComponent(data.title);

    const [tracksResponse, albumsResponse] = await Promise.all([
      fetch(`https://api.deezer.com/search?q=${encodedQuery}`),
      fetch(`https://api.deezer.com/search/album?q=${encodedQuery}`),
    ]);

    const tracksData = await tracksResponse.json();
    const albumsData = await albumsResponse.json();

    return {
      tracks: tracksData.data || [],
      albums: albumsData.data || [],
    };
  }
}
