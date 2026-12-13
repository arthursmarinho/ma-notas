import { ConfigService } from '@nestjs/config';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { RedisService } from '../redis/redis.service.js';
import { SearchService } from './search.service.js';

function jsonResponse(body: unknown): Response {
  return {
    ok: true,
    status: 200,
    statusText: 'OK',
    json: async () => body,
  } as Response;
}

describe('SearchService', () => {
  let redis: {
    getJson: ReturnType<typeof vi.fn>;
    setJson: ReturnType<typeof vi.fn>;
  };
  let service: SearchService;

  beforeEach(() => {
    redis = {
      getJson: vi.fn().mockResolvedValue(null),
      setJson: vi.fn().mockResolvedValue(undefined),
    };

    const config = {
      get: (key: string) => {
        if (key === 'GOOGLE_API_KEY') {
          return 'google-key';
        }
        if (key === 'THE_MOVIE_DB_API_KEY') {
          return 'tmdb-key';
        }
        return undefined;
      },
    };

    service = new SearchService(
      redis as unknown as RedisService,
      config as unknown as ConfigService,
    );

    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);

        if (url.includes('googleapis.com/books')) {
          return jsonResponse({
            items: [{ id: 'b1', volumeInfo: { title: 'Duna' } }],
          });
        }

        if (url.includes('search/movie')) {
          return jsonResponse({
            results: [{ id: 1, title: 'Dune' }],
          });
        }

        if (url.includes('search/tv')) {
          return jsonResponse({
            results: [{ id: 2, name: 'Dune: Prophecy' }],
          });
        }

        if (url.includes('search/album')) {
          return jsonResponse({
            data: [{ id: 3, title: 'OST' }],
          });
        }

        if (url.includes('api.deezer.com/search')) {
          return jsonResponse({
            data: [{ id: 4, title: 'Track' }],
          });
        }

        if (url.includes('youtube/v3/search')) {
          return jsonResponse({
            items: [
              {
                id: { videoId: 'yt1' },
                snippet: { title: 'Trailer' },
              },
            ],
          });
        }

        throw new Error(`Unexpected fetch: ${url}`);
      }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns cached search results without calling providers', async () => {
    redis.getJson.mockResolvedValue({
      query: 'duna',
      category: 'books',
      results: [{ type: 'BOOK', externalId: 'cached', title: 'Cached' }],
      cached: false,
      providerErrors: [],
    });

    const response = await service.search('duna', 'books');

    expect(response.cached).toBe(true);
    expect(response.results[0]?.externalId).toBe('cached');
    expect(fetch).not.toHaveBeenCalled();
    expect(redis.setJson).not.toHaveBeenCalled();
  });

  it('fetches books, caches the payload, and marks cached=false', async () => {
    const response = await service.search('  Duna  ', 'books');

    expect(response.query).toBe('Duna');
    expect(response.category).toBe('books');
    expect(response.cached).toBe(false);
    expect(response.results).toHaveLength(1);
    expect(response.results[0]).toMatchObject({
      type: 'BOOK',
      title: 'Duna',
    });
    expect(redis.setJson).toHaveBeenCalledOnce();
  });

  it('keeps other providers when one fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: RequestInfo | URL) => {
        const url = String(input);
        if (url.includes('googleapis.com/books')) {
          return {
            ok: false,
            status: 429,
            statusText: 'Too Many Requests',
            json: async () => ({}),
          } as Response;
        }
        if (url.includes('search/movie')) {
          return jsonResponse({ results: [{ id: 1, title: 'Dune' }] });
        }
        if (url.includes('search/tv')) {
          return jsonResponse({ results: [] });
        }
        if (url.includes('search/album')) {
          return jsonResponse({ data: [] });
        }
        if (url.includes('api.deezer.com/search')) {
          return jsonResponse({ data: [] });
        }
        if (url.includes('youtube')) {
          return jsonResponse({ items: [] });
        }
        throw new Error(url);
      }),
    );

    const response = await service.search('dune', 'all');

    expect(response.results.some((item) => item.type === 'MOVIE')).toBe(true);
    expect(response.providerErrors.length).toBeGreaterThan(0);
  });
});
