import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { AppModule } from '../src/app.module.js';
import { PrismaService } from '../src/prisma/prisma.service.js';
import { RedisService } from '../src/redis/redis.service.js';
import { createInMemoryPrisma } from './helpers/in-memory-prisma.js';
import { installExternalApiMocks } from './helpers/mock-external-apis.js';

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

const bookSnapshot = {
  type: 'BOOK' as const,
  externalId: '',
  title: 'Duna',
  description: 'Sci-fi epic',
  creator: 'Frank Herbert',
  releaseDate: '1965',
  externalRating: 4.5,
};

describe('MA-Reviews API (e2e)', () => {
  let app: INestApplication;
  let server: ReturnType<INestApplication['getHttpServer']>;

  const runId = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const username = `e2e_${runId}`;
  const email = `${username}@example.com`;
  const otherUsername = `e2e_${runId}_b`;
  const otherEmail = `${otherUsername}@example.com`;
  const password = 'password123';
  const bookExternalId = `e2e-${runId}-book`;
  const movieExternalId = `e2e-${runId}-movie`;

  let accessToken = '';
  let otherToken = '';
  let reviewId = 0;

  beforeAll(async () => {
    process.env.JWT_SECRET ||= 'e2e-test-secret-not-for-production';
    process.env.GOOGLE_API_KEY ||= 'e2e-google-key';
    process.env.THE_MOVIE_DB_API_KEY ||= 'e2e-tmdb-key';

    installExternalApiMocks();
    bookSnapshot.externalId = bookExternalId;

    const module = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(RedisService)
      .useClass(MemoryRedisService)
      .overrideProvider(PrismaService)
      .useValue(createInMemoryPrisma())
      .compile();

    app = module.createNestApplication({ logger: false });
    app.setGlobalPrefix('api');
    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );
    await app.init();

    server = app.getHttpServer();
  });

  afterAll(async () => {
    await app?.close();
    vi.unstubAllGlobals();
  });

  it('GET /api/health reports the API is up', async () => {
    const response = await request(server).get('/api/health').expect(200);
    expect(response.body).toEqual({
      name: 'ma-reviews-api',
      status: 'ok',
    });
  });

  it('rejects short usernames on register', async () => {
    await request(server)
      .post('/api/auth/register')
      .send({ email, username: 'ab', password })
      .expect(400);
  });

  it('creates an account and returns a JWT', async () => {
    const response = await request(server)
      .post('/api/auth/register')
      .send({ email, username, password })
      .expect(201);

    expect(response.body.user.username).toBe(username);
    expect(response.body.user.email).toBe(email);
    expect(response.body.accessToken).toEqual(expect.any(String));
    accessToken = response.body.accessToken as string;
  });

  it('rejects a duplicate username', async () => {
    await request(server)
      .post('/api/auth/register')
      .send({ email: `dup_${email}`, username, password })
      .expect(409);
  });

  it('rejects invalid login credentials', async () => {
    await request(server)
      .post('/api/auth/login')
      .send({ identifier: username, password: 'wrong-password' })
      .expect(401);
  });

  it('logs in with username', async () => {
    const response = await request(server)
      .post('/api/auth/login')
      .send({ identifier: username, password })
      .expect(200);

    expect(response.body.accessToken).toEqual(expect.any(String));
    accessToken = response.body.accessToken as string;
  });

  it('logs in with email', async () => {
    const response = await request(server)
      .post('/api/auth/login')
      .send({ identifier: email, password })
      .expect(200);

    expect(response.body.accessToken).toEqual(expect.any(String));
    accessToken = response.body.accessToken as string;
  });

  it('blocks /api/auth/me without a token', async () => {
    await request(server).get('/api/auth/me').expect(401);
  });

  it('returns the current user with a valid token', async () => {
    const response = await request(server)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(response.body.username).toBe(username);
  });

  it('rejects empty search queries', async () => {
    await request(server).get('/api/search').query({ q: '' }).expect(400);
  });

  it('searches books through the unified search endpoint', async () => {
    const response = await request(server)
      .get('/api/search')
      .query({ q: 'duna', type: 'books' })
      .expect(200);

    expect(response.body.cached).toBe(false);
    expect(response.body.results).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          type: 'BOOK',
          title: 'Duna',
          externalId: 'book-dune',
        }),
      ]),
    );
  });

  it('returns cached search results on the second call', async () => {
    const response = await request(server)
      .get('/api/search')
      .query({ q: 'duna', type: 'books' })
      .expect(200);

    expect(response.body.cached).toBe(true);
  });

  it('does not leak book results when switching to the movies tab', async () => {
    const response = await request(server)
      .get('/api/search')
      .query({ q: 'duna', type: 'movies' })
      .expect(200);

    expect(response.body.category).toBe('movies');
    expect(
      response.body.results.every(
        (item: { type: string }) => item.type === 'MOVIE' || item.type === 'SERIES',
      ),
    ).toBe(true);
  });

  it('searches music and youtube categories', async () => {
    const music = await request(server)
      .get('/api/search')
      .query({ q: 'duna', type: 'music' })
      .expect(200);
    expect(
      music.body.results.some(
        (item: { type: string }) =>
          item.type === 'MUSIC_TRACK' || item.type === 'MUSIC_ALBUM',
      ),
    ).toBe(true);

    const youtube = await request(server)
      .get('/api/search')
      .query({ q: 'duna', type: 'youtube' })
      .expect(200);
    expect(youtube.body.results[0]).toMatchObject({
      type: 'YOUTUBE',
      externalId: 'yt-dune',
    });
  });

  it('loads media detail pages', async () => {
    const book = await request(server).get('/api/books/book-dune').expect(200);
    expect(book.body).toMatchObject({
      type: 'BOOK',
      title: 'Duna',
      cached: false,
    });

    const bookAgain = await request(server)
      .get('/api/books/book-dune')
      .expect(200);
    expect(bookAgain.body.cached).toBe(true);

    await request(server)
      .get('/api/movie/101')
      .expect(200)
      .expect((res) => {
        expect(res.body.creator).toBe('Denis Villeneuve');
      });

    await request(server)
      .get('/api/movie/tv/202')
      .expect(200)
      .expect((res) => {
        expect(res.body.type).toBe('SERIES');
      });

    await request(server).get('/api/music/track/404').expect(200);
    await request(server).get('/api/music/album/303').expect(200);
    await request(server).get('/api/youtube/yt-dune').expect(200);
  });

  it('returns 404 for a missing book', async () => {
    await request(server).get('/api/books/missing-book').expect(404);
  });

  it('blocks shelf writes without auth', async () => {
    await request(server)
      .put('/api/shelf')
      .send({
        ...bookSnapshot,
        status: 'WANT_TO_CONSUME',
      })
      .expect(401);
  });

  it('adds an item to the shelf and lists it', async () => {
    const created = await request(server)
      .put('/api/shelf')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        ...bookSnapshot,
        status: 'WANT_TO_CONSUME',
      })
      .expect(200);

    expect(created.body.status).toBe('WANT_TO_CONSUME');
    expect(created.body.mediaItem.externalId).toBe(bookExternalId);

    const listed = await request(server)
      .get('/api/shelf')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(listed.body).toHaveLength(1);

    const item = await request(server)
      .get('/api/shelf/item')
      .query({ type: 'BOOK', externalId: bookExternalId })
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(item.body.status).toBe('WANT_TO_CONSUME');
  });

  it('updates shelf status to COMPLETED and filters by status', async () => {
    await request(server)
      .put('/api/shelf')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        ...bookSnapshot,
        status: 'COMPLETED',
      })
      .expect(200);

    const completed = await request(server)
      .get('/api/shelf')
      .query({ status: 'COMPLETED' })
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(completed.body).toHaveLength(1);
    expect(completed.body[0].completedAt).toBeTruthy();

    const inProgress = await request(server)
      .get('/api/shelf')
      .query({ status: 'IN_PROGRESS' })
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(inProgress.body).toHaveLength(0);
  });

  it('rejects a review score outside 1-5', async () => {
    await request(server)
      .post('/api/review')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        ...bookSnapshot,
        score: 6,
        body: 'Too high',
      })
      .expect(400);
  });

  it('creates a review and persists the media item', async () => {
    const response = await request(server)
      .post('/api/review')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        ...bookSnapshot,
        score: 5,
        body: 'Excelente leitura.',
      })
      .expect(201);

    reviewId = response.body.id as number;
    expect(response.body.mediaItem.title).toBe('Duna');
    expect(response.body.user.username).toBe(username);
  });

  it('rejects a second review of the same item', async () => {
    await request(server)
      .post('/api/review')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        ...bookSnapshot,
        score: 4,
        body: 'Again',
      })
      .expect(409);
  });

  it('lists community reviews for that item', async () => {
    const response = await request(server)
      .get('/api/review')
      .query({ type: 'BOOK', externalId: bookExternalId })
      .expect(200);

    expect(response.body).toHaveLength(1);
    expect(response.body[0].body).toBe('Excelente leitura.');
  });

  it('updates the review', async () => {
    const response = await request(server)
      .put(`/api/review/${reviewId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .send({ score: 4, body: 'Quase perfeito.' })
      .expect(200);

    expect(response.body.score).toBe(4);
    expect(response.body.body).toBe('Quase perfeito.');
  });

  it('does not let another user edit or delete the review', async () => {
    const other = await request(server)
      .post('/api/auth/register')
      .send({ email: otherEmail, username: otherUsername, password })
      .expect(201);

    otherToken = other.body.accessToken as string;

    await request(server)
      .put(`/api/review/${reviewId}`)
      .set('Authorization', `Bearer ${otherToken}`)
      .send({ body: 'hack' })
      .expect(403);

    await request(server)
      .delete(`/api/review/${reviewId}`)
      .set('Authorization', `Bearer ${otherToken}`)
      .expect(403);
  });

  it('returns profile shelves, reviews and monthly completions', async () => {
    const response = await request(server)
      .get('/api/profile/me')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(response.body.user.username).toBe(username);
    expect(response.body.monthlyCompletions).toBe(1);
    expect(response.body.shelves).toHaveLength(1);
    expect(response.body.reviews).toHaveLength(1);
    expect(response.body.month).toMatchObject({
      year: expect.any(Number),
      month: expect.any(Number),
    });
  });

  it('adds a movie to the shelf as IN_PROGRESS', async () => {
    await request(server)
      .put('/api/shelf')
      .set('Authorization', `Bearer ${accessToken}`)
      .send({
        type: 'MOVIE',
        externalId: movieExternalId,
        title: 'Dune',
        status: 'IN_PROGRESS',
      })
      .expect(200);

    const listed = await request(server)
      .get('/api/shelf')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(listed.body).toHaveLength(2);
  });

  it('deletes the review', async () => {
    await request(server)
      .delete(`/api/review/${reviewId}`)
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(204);

    const listed = await request(server)
      .get('/api/review')
      .query({ type: 'BOOK', externalId: bookExternalId })
      .expect(200);

    expect(listed.body).toHaveLength(0);
  });
});
