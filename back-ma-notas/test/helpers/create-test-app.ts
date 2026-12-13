import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { AppModule } from '../../src/app.module.js';
import { PrismaService } from '../../src/prisma/prisma.service.js';
import { RedisService } from '../../src/redis/redis.service.js';
import { createInMemoryPrisma } from './in-memory-prisma.js';
import { installExternalApiMocks } from './mock-external-apis.js';

class MemoryRedisService {
  private readonly store = new Map<string, string>();

  isReady(): boolean {
    return true;
  }

  async get(key: string): Promise<string | null> {
    return this.store.get(key) ?? null;
  }

  async getJson<T>(key: string): Promise<T | null> {
    const raw = this.store.get(key);
    return raw ? (JSON.parse(raw) as T) : null;
  }

  async set(key: string, value: string): Promise<void> {
    this.store.set(key, value);
  }

  async setJson(key: string, value: unknown): Promise<void> {
    this.store.set(key, JSON.stringify(value));
  }

  async del(key: string): Promise<void> {
    this.store.delete(key);
  }
}

export async function createTestApp(): Promise<INestApplication> {
  process.env.JWT_SECRET ||= 'e2e-test-secret-not-for-production';
  process.env.GOOGLE_API_KEY ||= 'e2e-google-key';
  process.env.THE_MOVIE_DB_API_KEY ||= 'e2e-tmdb-key';

  installExternalApiMocks();

  const module = await Test.createTestingModule({
    imports: [AppModule],
  })
    .overrideProvider(RedisService)
    .useClass(MemoryRedisService)
    .overrideProvider(PrismaService)
    .useValue(createInMemoryPrisma())
    .compile();

  const app = module.createNestApplication({ logger: false });
  app.setGlobalPrefix('api');
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  await app.init();
  return app;
}
