import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  type MediaSearchCategory,
  type MediaSearchResponse,
  type NormalizedMediaItem,
} from '../common/media.types.js';
import { RedisService } from '../redis/redis.service.js';
import {
  normalizeAlbums,
  normalizeBooks,
  normalizeMovies,
  normalizeSeries,
  normalizeTracks,
  normalizeYoutube,
} from './search.normalizers.js';

const SEARCH_CACHE_TTL_SECONDS = 300;
const SEARCH_CACHE_PREFIX = 'search:v1';
const RESULTS_PER_PROVIDER = 5;

type ProviderName =
  | 'books'
  | 'movies'
  | 'series'
  | 'tracks'
  | 'albums'
  | 'youtube';

type ProviderResult = {
  name: ProviderName;
  items: NormalizedMediaItem[];
};

@Injectable()
export class SearchService {
  private readonly logger = new Logger(SearchService.name);

  constructor(
    private readonly redis: RedisService,
    private readonly configService: ConfigService,
  ) {}

  async search(
    query: string,
    type: MediaSearchCategory = 'all',
  ): Promise<MediaSearchResponse> {
    const normalizedQuery = query.trim();
    const category = type || 'all';
    const cacheKey = this.buildCacheKey(normalizedQuery, category);

    const cached = await this.redis.getJson<MediaSearchResponse>(cacheKey);
    if (cached) {
      return {
        ...cached,
        cached: true,
        providerErrors: cached.providerErrors ?? [],
      };
    }

    const { results, providerErrors } = await this.fetchProviders(
      normalizedQuery,
      category,
    );

    const response: MediaSearchResponse = {
      query: normalizedQuery,
      category,
      results,
      cached: false,
      providerErrors,
    };

    const shouldCache = results.length > 0 || providerErrors.length === 0;
    if (shouldCache) {
      await this.redis.setJson(cacheKey, response, SEARCH_CACHE_TTL_SECONDS);
    }

    return response;
  }

  private buildCacheKey(query: string, category: MediaSearchCategory): string {
    const normalized = query.toLowerCase().replace(/\s+/g, ' ').trim();
    return `${SEARCH_CACHE_PREFIX}:${category}:${encodeURIComponent(normalized)}`;
  }

  private async fetchProviders(
    query: string,
    category: MediaSearchCategory,
  ): Promise<{
    results: NormalizedMediaItem[];
    providerErrors: string[];
  }> {
    const encodedQuery = encodeURIComponent(query);
    const googleApiKey = this.configService.get<string>('GOOGLE_API_KEY') ?? '';
    const tmdbApiKey =
      this.configService.get<string>('THE_MOVIE_DB_API_KEY') ?? '';

    const tasks: Array<() => Promise<ProviderResult>> = [];

    if (category === 'all' || category === 'books') {
      tasks.push(() => this.searchBooks(encodedQuery, googleApiKey));
    }

    if (category === 'all' || category === 'movies') {
      tasks.push(() => this.searchMovies(encodedQuery, tmdbApiKey));
      tasks.push(() => this.searchSeries(encodedQuery, tmdbApiKey));
    }

    if (category === 'all' || category === 'music') {
      tasks.push(() => this.searchTracks(encodedQuery));
      tasks.push(() => this.searchAlbums(encodedQuery));
    }

    if (category === 'all' || category === 'youtube') {
      tasks.push(() => this.searchYoutube(encodedQuery, googleApiKey));
    }

    const settled = await Promise.allSettled(tasks.map((task) => task()));
    const results: NormalizedMediaItem[] = [];
    const providerErrors: string[] = [];

    for (const outcome of settled) {
      if (outcome.status === 'fulfilled') {
        results.push(...outcome.value.items);
        continue;
      }

      const message =
        outcome.reason instanceof Error
          ? outcome.reason.message
          : String(outcome.reason);
      providerErrors.push(message);
      this.logger.warn(`Search provider failed: ${message}`);
    }

    return { results, providerErrors };
  }

  private async searchBooks(
    encodedQuery: string,
    apiKey: string,
  ): Promise<ProviderResult> {
    if (!apiKey) {
      throw new Error('books: missing GOOGLE_API_KEY');
    }

    const data = await this.fetchJson<{ items?: unknown[] }>(
      `https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${apiKey}`,
      'books',
    );

    return {
      name: 'books',
      items: normalizeBooks(data.items, RESULTS_PER_PROVIDER),
    };
  }

  private async searchMovies(
    encodedQuery: string,
    apiKey: string,
  ): Promise<ProviderResult> {
    if (!apiKey) {
      throw new Error('movies: missing THE_MOVIE_DB_API_KEY');
    }

    const data = await this.fetchJson<{ results?: unknown[] }>(
      `https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&language=pt-BR&api_key=${apiKey}`,
      'movies',
    );

    return {
      name: 'movies',
      items: normalizeMovies(data.results, RESULTS_PER_PROVIDER),
    };
  }

  private async searchSeries(
    encodedQuery: string,
    apiKey: string,
  ): Promise<ProviderResult> {
    if (!apiKey) {
      throw new Error('series: missing THE_MOVIE_DB_API_KEY');
    }

    const data = await this.fetchJson<{ results?: unknown[] }>(
      `https://api.themoviedb.org/3/search/tv?query=${encodedQuery}&language=pt-BR&api_key=${apiKey}`,
      'series',
    );

    return {
      name: 'series',
      items: normalizeSeries(data.results, RESULTS_PER_PROVIDER),
    };
  }

  private async searchTracks(encodedQuery: string): Promise<ProviderResult> {
    const data = await this.fetchJson<{ data?: unknown[] }>(
      `https://api.deezer.com/search?q=${encodedQuery}`,
      'tracks',
    );

    return {
      name: 'tracks',
      items: normalizeTracks(data.data, RESULTS_PER_PROVIDER),
    };
  }

  private async searchAlbums(encodedQuery: string): Promise<ProviderResult> {
    const data = await this.fetchJson<{ data?: unknown[] }>(
      `https://api.deezer.com/search/album?q=${encodedQuery}`,
      'albums',
    );

    return {
      name: 'albums',
      items: normalizeAlbums(data.data, RESULTS_PER_PROVIDER),
    };
  }

  private async searchYoutube(
    encodedQuery: string,
    apiKey: string,
  ): Promise<ProviderResult> {
    if (!apiKey) {
      throw new Error('youtube: missing GOOGLE_API_KEY');
    }

    const data = await this.fetchJson<{ items?: unknown[] }>(
      `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${apiKey}`,
      'youtube',
    );

    return {
      name: 'youtube',
      items: normalizeYoutube(data.items, RESULTS_PER_PROVIDER),
    };
  }

  private async fetchJson<T>(url: string, provider: ProviderName): Promise<T> {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(
        `${provider} returned HTTP ${response.status} ${response.statusText}`,
      );
    }

    return (await response.json()) as T;
  }
}
