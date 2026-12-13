import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { normalizeBookDetail } from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import {
  MediaType,
  type MediaDetailResponse,
} from '../common/media.types.js';
import { GetBookDto } from './dto/get-book.dto.js';

@Injectable()
export class BooksService {
  constructor(
    private readonly configService: ConfigService,
    private readonly mediaCache: MediaCacheService,
  ) {}

  async searchBook(data: GetBookDto) {
    const apiKey = this.configService.get<string>('GOOGLE_API_KEY');
    const encodedQuery = encodeURIComponent(data.title);

    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${apiKey}`,
    );

    return response.json();
  }

  async getById(externalId: string): Promise<MediaDetailResponse> {
    return this.mediaCache.getOrFetchDetail(MediaType.BOOK, externalId, () =>
      this.fetchBookDetail(externalId),
    );
  }

  private async fetchBookDetail(externalId: string) {
    const apiKey = this.configService.get<string>('GOOGLE_API_KEY') ?? '';
    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(externalId)}?key=${apiKey}`,
    );

    if (response.status === 404) {
      throw new NotFoundException(`Book not found: ${externalId}`);
    }

    if (!response.ok) {
      throw new InternalServerErrorException(
        `Google Books detail failed (${response.status})`,
      );
    }

    const data = (await response.json()) as Parameters<
      typeof normalizeBookDetail
    >[0];
    const item = normalizeBookDetail(data);

    if (!item) {
      throw new NotFoundException(`Book not found: ${externalId}`);
    }

    return item;
  }
}
