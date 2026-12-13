import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { normalizeYoutubeDetail } from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import {
  MediaType,
  type MediaDetailResponse,
} from '../common/media.types.js';
import { GetYoutubeVideoDto } from './dto/search-youtube-video.dto.js';

@Injectable()
export class YoutubeService {
  constructor(
    private readonly configService: ConfigService,
    private readonly mediaCache: MediaCacheService,
  ) {}

  async searchVideo(query: GetYoutubeVideoDto) {
    const apiKey = this.configService.get<string>('GOOGLE_API_KEY');
    const encodedQuery = encodeURIComponent(query.title);

    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${apiKey}`,
    );

    return response.json();
  }

  async getById(externalId: string): Promise<MediaDetailResponse> {
    return this.mediaCache.getOrFetchDetail(
      MediaType.YOUTUBE,
      externalId,
      () => this.fetchVideoDetail(externalId),
    );
  }

  private async fetchVideoDetail(externalId: string) {
    const apiKey = this.configService.get<string>('GOOGLE_API_KEY') ?? '';
    const response = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${encodeURIComponent(externalId)}&key=${apiKey}`,
    );

    if (!response.ok) {
      throw new InternalServerErrorException(
        `YouTube detail failed (${response.status})`,
      );
    }

    const data = (await response.json()) as {
      items?: Array<Parameters<typeof normalizeYoutubeDetail>[0]>;
      error?: { message?: string; errors?: Array<{ reason?: string }> };
    };

    if (data.error) {
      const reason = data.error.errors?.[0]?.reason;
      if (reason === 'keyInvalid' || reason === 'badRequest') {
        throw new InternalServerErrorException(
          'YouTube detail failed (invalid API key)',
        );
      }

      throw new InternalServerErrorException(
        data.error.message ?? 'YouTube detail failed',
      );
    }

    const raw = data.items?.[0];
    const item = raw ? normalizeYoutubeDetail(raw) : null;

    if (!item) {
      throw new NotFoundException(`YouTube video not found: ${externalId}`);
    }

    return item;
  }
}
