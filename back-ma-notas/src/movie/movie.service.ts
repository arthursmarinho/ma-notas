import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  normalizeMovieDetail,
  normalizeSeriesDetail,
} from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import {
  MediaType,
  type MediaDetailResponse,
} from '../common/media.types.js';
import { GetMovieDto } from './dto/get-movie.dto.js';

@Injectable()
export class MovieService {
  constructor(
    private readonly configService: ConfigService,
    private readonly mediaCache: MediaCacheService,
  ) {}

  async searchMovie(data: GetMovieDto) {
    const apiKey = this.configService.get<string>('THE_MOVIE_DB_API_KEY');
    const searchTerms = encodeURIComponent(data.title);
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${searchTerms}&language=pt-BR&api_key=${apiKey}`,
    );

    return response.json();
  }

  async getMovieById(externalId: string): Promise<MediaDetailResponse> {
    return this.mediaCache.getOrFetchDetail(MediaType.MOVIE, externalId, () =>
      this.fetchMovieDetail(externalId),
    );
  }

  async getSeriesById(externalId: string): Promise<MediaDetailResponse> {
    return this.mediaCache.getOrFetchDetail(MediaType.SERIES, externalId, () =>
      this.fetchSeriesDetail(externalId),
    );
  }

  private tmdbKey(): string {
    return this.configService.get<string>('THE_MOVIE_DB_API_KEY') ?? '';
  }

  private async fetchMovieDetail(externalId: string) {
    const response = await fetch(
      `https://api.themoviedb.org/3/movie/${encodeURIComponent(externalId)}?language=pt-BR&append_to_response=credits&api_key=${this.tmdbKey()}`,
    );

    if (response.status === 404) {
      throw new NotFoundException(`Movie not found: ${externalId}`);
    }

    if (!response.ok) {
      throw new InternalServerErrorException(
        `TMDb movie detail failed (${response.status})`,
      );
    }

    const data = (await response.json()) as Parameters<
      typeof normalizeMovieDetail
    >[0];
    const item = normalizeMovieDetail(data);

    if (!item) {
      throw new NotFoundException(`Movie not found: ${externalId}`);
    }

    return item;
  }

  private async fetchSeriesDetail(externalId: string) {
    const response = await fetch(
      `https://api.themoviedb.org/3/tv/${encodeURIComponent(externalId)}?language=pt-BR&api_key=${this.tmdbKey()}`,
    );

    if (response.status === 404) {
      throw new NotFoundException(`Series not found: ${externalId}`);
    }

    if (!response.ok) {
      throw new InternalServerErrorException(
        `TMDb series detail failed (${response.status})`,
      );
    }

    const data = (await response.json()) as Parameters<
      typeof normalizeSeriesDetail
    >[0];
    const item = normalizeSeriesDetail(data);

    if (!item) {
      throw new NotFoundException(`Series not found: ${externalId}`);
    }

    return item;
  }
}
