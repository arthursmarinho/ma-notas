import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Redis as UpstashRedis } from '@upstash/redis';
import { Redis as IoRedis } from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RedisService.name);
  private ioClient: IoRedis | null = null;
  private upstashClient: UpstashRedis | null = null;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit(): void {
    const upstashUrl = this.configService.get<string>('UPSTASH_REDIS_REST_URL');
    const upstashToken = this.configService.get<string>(
      'UPSTASH_REDIS_REST_TOKEN',
    );

    if (upstashUrl && upstashToken) {
      this.upstashClient = new UpstashRedis({
        url: upstashUrl,
        token: upstashToken,
      });
      this.logger.log('Using Upstash Redis REST client');
      return;
    }

    const redisUrl = this.configService.get<string>('REDIS_URL');

    if (!redisUrl) {
      this.logger.warn(
        'REDIS_URL / Upstash REST credentials not set; Redis cache operations will be no-ops',
      );
      return;
    }

    this.ioClient = new IoRedis(redisUrl, {
      maxRetriesPerRequest: 3,
      enableOfflineQueue: false,
    });

    this.ioClient.on('connect', () => {
      this.logger.log('Connected to Redis');
    });

    this.ioClient.on('error', (error: Error) => {
      this.logger.error(`Redis error: ${error.message}`);
    });
  }

  async onModuleDestroy(): Promise<void> {
    if (!this.ioClient) {
      return;
    }

    await this.ioClient.quit();
    this.ioClient = null;
  }

  isReady(): boolean {
    if (this.upstashClient) {
      return true;
    }

    return this.ioClient?.status === 'ready';
  }

  async get(key: string): Promise<string | null> {
    if (this.upstashClient) {
      try {
        const value = await this.upstashClient.get<string>(key);
        if (value === null || value === undefined) {
          return null;
        }
        return typeof value === 'string' ? value : JSON.stringify(value);
      } catch (error: unknown) {
        this.logCommandFailure('get', error);
        return null;
      }
    }

    if (!this.ioClient || this.ioClient.status !== 'ready') {
      return null;
    }

    try {
      return await this.ioClient.get(key);
    } catch (error: unknown) {
      this.logCommandFailure('get', error);
      return null;
    }
  }

  async getJson<T>(key: string): Promise<T | null> {
    if (this.upstashClient) {
      try {
        const value = await this.upstashClient.get<T>(key);
        return value ?? null;
      } catch (error: unknown) {
        this.logCommandFailure('getJson', error);
        return null;
      }
    }

    const value = await this.get(key);

    if (!value) {
      return null;
    }

    try {
      return JSON.parse(value) as T;
    } catch {
      this.logger.warn(`Failed to parse Redis JSON for key: ${key}`);
      return null;
    }
  }

  async set(key: string, value: string, ttlSeconds?: number): Promise<void> {
    if (this.upstashClient) {
      try {
        if (ttlSeconds !== undefined) {
          await this.upstashClient.set(key, value, { ex: ttlSeconds });
          return;
        }

        await this.upstashClient.set(key, value);
      } catch (error: unknown) {
        this.logCommandFailure('set', error);
      }
      return;
    }

    if (!this.ioClient || this.ioClient.status !== 'ready') {
      return;
    }

    try {
      if (ttlSeconds !== undefined) {
        await this.ioClient.set(key, value, 'EX', ttlSeconds);
        return;
      }

      await this.ioClient.set(key, value);
    } catch (error: unknown) {
      this.logCommandFailure('set', error);
    }
  }

  async setJson(
    key: string,
    value: unknown,
    ttlSeconds?: number,
  ): Promise<void> {
    if (this.upstashClient) {
      try {
        if (ttlSeconds !== undefined) {
          await this.upstashClient.set(key, value, { ex: ttlSeconds });
          return;
        }

        await this.upstashClient.set(key, value);
      } catch (error: unknown) {
        this.logCommandFailure('setJson', error);
      }
      return;
    }

    await this.set(key, JSON.stringify(value), ttlSeconds);
  }

  async del(key: string): Promise<void> {
    if (this.upstashClient) {
      try {
        await this.upstashClient.del(key);
      } catch (error: unknown) {
        this.logCommandFailure('del', error);
      }
      return;
    }

    if (!this.ioClient || this.ioClient.status !== 'ready') {
      return;
    }

    try {
      await this.ioClient.del(key);
    } catch (error: unknown) {
      this.logCommandFailure('del', error);
    }
  }

  private logCommandFailure(command: string, error: unknown): void {
    const message = error instanceof Error ? error.message : String(error);
    this.logger.warn(`Redis ${command} failed: ${message}`);
  }
}
