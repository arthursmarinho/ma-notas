import { Global, Module } from '@nestjs/common';
import { MediaCacheService } from '../common/media-cache.service.js';
import { RedisService } from './redis.service.js';

@Global()
@Module({
  providers: [RedisService, MediaCacheService],
  exports: [RedisService, MediaCacheService],
})
export class RedisModule {}
