import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import {
  normalizeAlbumDetail,
  normalizeTrackDetail,
} from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import {
  MediaType,
  type MediaDetailResponse,
} from '../common/media.types.js';
import { GetMusicDto } from './dto/get-music.dto.js';

@Injectable()
export class MusicService {
  constructor(private readonly mediaCache: MediaCacheService) {}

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

  async getTrackById(externalId: string): Promise<MediaDetailResponse> {
    return this.mediaCache.getOrFetchDetail(
      MediaType.MUSIC_TRACK,
      externalId,
      () => this.fetchTrackDetail(externalId),
    );
  }

  async getAlbumById(externalId: string): Promise<MediaDetailResponse> {
    return this.mediaCache.getOrFetchDetail(
      MediaType.MUSIC_ALBUM,
      externalId,
      () => this.fetchAlbumDetail(externalId),
    );
  }

  private async fetchTrackDetail(externalId: string) {
    const response = await fetch(
      `https://api.deezer.com/track/${encodeURIComponent(externalId)}`,
    );

    if (!response.ok) {
      throw new InternalServerErrorException(
        `Deezer track detail failed (${response.status})`,
      );
    }

    const data = (await response.json()) as Parameters<
      typeof normalizeTrackDetail
    >[0];
    const item = normalizeTrackDetail(data);

    if (!item) {
      throw new NotFoundException(`Track not found: ${externalId}`);
    }

    return item;
  }

  private async fetchAlbumDetail(externalId: string) {
    const response = await fetch(
      `https://api.deezer.com/album/${encodeURIComponent(externalId)}`,
    );

    if (!response.ok) {
      throw new InternalServerErrorException(
        `Deezer album detail failed (${response.status})`,
      );
    }

    const data = (await response.json()) as Parameters<
      typeof normalizeAlbumDetail
    >[0];
    const item = normalizeAlbumDetail(data);

    if (!item) {
      throw new NotFoundException(`Album not found: ${externalId}`);
    }

    return item;
  }
}
