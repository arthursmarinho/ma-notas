import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MediaType } from './media.types.js';
import { MediaCacheService } from './media-cache.service.js';
import { RedisService } from '../redis/redis.service.js';

describe('MediaCacheService', () => {
  let redis: {
    getJson: ReturnType<typeof vi.fn>;
    setJson: ReturnType<typeof vi.fn>;
  };
  let service: MediaCacheService;

  beforeEach(() => {
    redis = {
      getJson: vi.fn().mockResolvedValue(null),
      setJson: vi.fn().mockResolvedValue(undefined),
    };
    service = new MediaCacheService(redis as unknown as RedisService);
  });

  it('returns cached detail without calling the loader', async () => {
    redis.getJson.mockResolvedValue({
      type: MediaType.BOOK,
      externalId: 'abc',
      title: 'Duna',
    });

    const loader = vi.fn();
    const result = await service.getOrFetchDetail(
      MediaType.BOOK,
      'abc',
      loader,
    );

    expect(result.cached).toBe(true);
    expect(result.title).toBe('Duna');
    expect(loader).not.toHaveBeenCalled();
  });

  it('loads, stores, and returns a miss as cached=false', async () => {
    const result = await service.getOrFetchDetail(MediaType.BOOK, 'abc', async () => ({
      type: MediaType.BOOK,
      externalId: 'abc',
      title: 'Duna',
    }));

    expect(result.cached).toBe(false);
    expect(redis.setJson).toHaveBeenCalledOnce();
  });
});
