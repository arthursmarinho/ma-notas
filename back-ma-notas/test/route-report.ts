import type { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest';
import { createLocalEnvApp } from './helpers/create-local-env-app.js';
import { createTestApp } from './helpers/create-test-app.js';

const GREEN = '\x1b[32m';
const RED = '\x1b[31m';
const DIM = '\x1b[2m';
const BOLD = '\x1b[1m';
const RESET = '\x1b[0m';

type RouteResult = {
  name: string;
  method: string;
  path: string;
  expected: number;
  actual: number;
  ms: number;
  ok: boolean;
  detail?: string;
};

type AuthBody = {
  accessToken: string;
  user: { id: number; username: string };
};

type ReviewBody = {
  id: number;
};

function extractDetail(body: unknown): string | undefined {
  if (!body || typeof body !== 'object') {
    return undefined;
  }

  const record = body as Record<string, unknown>;
  if (typeof record.message === 'string') {
    return record.message;
  }
  if (Array.isArray(record.message)) {
    return record.message.map(String).join(', ');
  }
  if (typeof record.error === 'string') {
    return record.error;
  }
  return undefined;
}

function printReport(title: string, rows: RouteResult[]): void {
  if (rows.length === 0) {
    return;
  }

  const nameWidth = Math.max(18, ...rows.map((row) => row.name.length));
  const pathWidth = Math.max(16, ...rows.map((row) => row.path.length));
  const methodWidth = 6;
  const statusWidth = 8;
  const timeWidth = 8;
  const resultWidth = 6;

  const line = (parts: string[]) => parts.join('  ');

  console.log('');
  console.log(`${BOLD}${title}${RESET}`);
  console.log(
    DIM +
      line([
        'ROTA'.padEnd(nameWidth),
        'MÉTODO'.padEnd(methodWidth),
        'PATH'.padEnd(pathWidth),
        'STATUS'.padEnd(statusWidth),
        'TEMPO'.padStart(timeWidth),
        'RESULT'.padEnd(resultWidth),
      ]) +
      RESET,
  );
  console.log(
    DIM +
      '─'.repeat(nameWidth + methodWidth + pathWidth + statusWidth + timeWidth + resultWidth + 10) +
      RESET,
  );

  for (const row of rows) {
    const color = row.ok ? GREEN : RED;
    const result = row.ok ? 'PASS' : 'FAIL';
    const status = `${row.actual}/${row.expected}`;
    const time = `${row.ms}ms`;

    console.log(
      color +
        line([
          row.name.padEnd(nameWidth),
          row.method.padEnd(methodWidth),
          row.path.padEnd(pathWidth),
          status.padEnd(statusWidth),
          time.padStart(timeWidth),
          result.padEnd(resultWidth),
        ]) +
        RESET,
    );

    if (!row.ok && row.detail) {
      console.log(`${RED}  ↳ ${row.detail}${RESET}`);
    }
  }

  const passed = rows.filter((row) => row.ok).length;
  const failed = rows.length - passed;
  const totalMs = rows.reduce((sum, row) => sum + row.ms, 0);

  console.log(
    DIM +
      '─'.repeat(nameWidth + methodWidth + pathWidth + statusWidth + timeWidth + resultWidth + 10) +
      RESET,
  );
  console.log(
    `${BOLD}${passed} passed${RESET}` +
      (failed > 0 ? `  ${RED}${failed} failed${RESET}` : '') +
      `  ${DIM}${rows.length} routes  ${totalMs}ms total${RESET}`,
  );
  console.log('');
}

describe('Route report (sandbox)', () => {
  let app: INestApplication;
  let server: ReturnType<INestApplication['getHttpServer']>;
  const results: RouteResult[] = [];

  const runId = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const username = `route_${runId}`;
  const email = `${username}@example.com`;
  const password = 'password123';
  const bookExternalId = `route-${runId}-book`;

  let accessToken = '';
  let reviewId = 0;

  beforeAll(async () => {
    app = await createTestApp();
    server = app.getHttpServer();
  });

  afterAll(async () => {
    printReport('MA-Reviews — rotas (sandbox / in-memory)', results);
    await app?.close();
    vi.unstubAllGlobals();
  });

  async function hit(
    name: string,
    method: 'get' | 'post' | 'put' | 'delete',
    path: string,
    expected: number,
    options?: {
      body?: Record<string, unknown>;
      query?: Record<string, string>;
      auth?: boolean;
    },
  ): Promise<request.Response> {
    const started = performance.now();
    let req = request(server)[method](path);

    if (options?.auth) {
      req = req.set('Authorization', `Bearer ${accessToken}`);
    }
    if (options?.query) {
      req = req.query(options.query);
    }
    if (options?.body) {
      req = req.send(options.body);
    }

    const response = await req;
    const ms = Math.round(performance.now() - started);
    const ok = response.status === expected;

    results.push({
      name,
      method: method.toUpperCase(),
      path,
      expected,
      actual: response.status,
      ms,
      ok,
      detail: ok ? undefined : extractDetail(response.body),
    });

    return response;
  }

  it('runs the MVP route matrix and prints a colored timing report', async () => {
    await hit('Health', 'get', '/api/health', 200);

    await hit('Register (invalid)', 'post', '/api/auth/register', 400, {
      body: { email, username: 'ab', password },
    });

    const registered = await hit('Register', 'post', '/api/auth/register', 201, {
      body: { email, username, password },
    });
    accessToken = (registered.body as AuthBody).accessToken ?? '';

    await hit('Register (duplicate)', 'post', '/api/auth/register', 409, {
      body: { email, username, password },
    });

    await hit('Login (invalid)', 'post', '/api/auth/login', 401, {
      body: { identifier: username, password: 'wrong-password' },
    });

    const loggedIn = await hit('Login', 'post', '/api/auth/login', 200, {
      body: { identifier: username, password },
    });
    accessToken = (loggedIn.body as AuthBody).accessToken ?? accessToken;

    await hit('Login (email)', 'post', '/api/auth/login', 200, {
      body: { identifier: email, password },
    });

    await hit('Me (no token)', 'get', '/api/auth/me', 401);

    await hit('Me', 'get', '/api/auth/me', 200, { auth: true });

    await hit('Search (empty)', 'get', '/api/search', 400, {
      query: { q: '' },
    });

    await hit('Search books', 'get', '/api/search', 200, {
      query: { q: 'duna', type: 'books' },
    });

    await hit('Search books (cache)', 'get', '/api/search', 200, {
      query: { q: 'duna', type: 'books' },
    });

    await hit('Search movies', 'get', '/api/search', 200, {
      query: { q: 'duna', type: 'movies' },
    });

    await hit('Search music', 'get', '/api/search', 200, {
      query: { q: 'duna', type: 'music' },
    });

    await hit('Search youtube', 'get', '/api/search', 200, {
      query: { q: 'duna', type: 'youtube' },
    });

    await hit('Book detail', 'get', '/api/books/book-dune', 200);
    await hit('Movie detail', 'get', '/api/movie/101', 200);
    await hit('Series detail', 'get', '/api/movie/tv/202', 200);
    await hit('Track detail', 'get', '/api/music/track/404', 200);
    await hit('Album detail', 'get', '/api/music/album/303', 200);
    await hit('YouTube detail', 'get', '/api/youtube/yt-dune', 200);
    await hit('Book detail (404)', 'get', '/api/books/missing-book', 404);

    await hit('Shelf upsert (no auth)', 'put', '/api/shelf', 401, {
      body: {
        type: 'BOOK',
        externalId: bookExternalId,
        title: 'Duna',
        status: 'WANT_TO_CONSUME',
      },
    });

    await hit('Shelf upsert', 'put', '/api/shelf', 200, {
      auth: true,
      body: {
        type: 'BOOK',
        externalId: bookExternalId,
        title: 'Duna',
        description: 'Sci-fi epic',
        creator: 'Frank Herbert',
        status: 'WANT_TO_CONSUME',
      },
    });

    await hit('Shelf list', 'get', '/api/shelf', 200, { auth: true });

    await hit('Shelf item', 'get', '/api/shelf/item', 200, {
      auth: true,
      query: { type: 'BOOK', externalId: bookExternalId },
    });

    await hit('Shelf complete', 'put', '/api/shelf', 200, {
      auth: true,
      body: {
        type: 'BOOK',
        externalId: bookExternalId,
        title: 'Duna',
        status: 'COMPLETED',
      },
    });

    await hit('Review (invalid score)', 'post', '/api/review', 400, {
      auth: true,
      body: {
        type: 'BOOK',
        externalId: bookExternalId,
        title: 'Duna',
        score: 6,
        body: 'Too high',
      },
    });

    const review = await hit('Review create', 'post', '/api/review', 201, {
      auth: true,
      body: {
        type: 'BOOK',
        externalId: bookExternalId,
        title: 'Duna',
        score: 5,
        body: 'Excelente leitura.',
      },
    });
    reviewId = (review.body as ReviewBody).id ?? 0;

    await hit('Review duplicate', 'post', '/api/review', 409, {
      auth: true,
      body: {
        type: 'BOOK',
        externalId: bookExternalId,
        title: 'Duna',
        score: 4,
        body: 'Again',
      },
    });

    await hit('Review list', 'get', '/api/review', 200, {
      query: { type: 'BOOK', externalId: bookExternalId },
    });

    await hit('Review update', 'put', `/api/review/${reviewId}`, 200, {
      auth: true,
      body: { score: 4, body: 'Quase perfeito.' },
    });

    await hit('Profile me', 'get', '/api/profile/me', 200, { auth: true });

    await hit('Review delete', 'delete', `/api/review/${reviewId}`, 204, {
      auth: true,
    });

    const failed = results.filter((row) => !row.ok);
    expect(
      failed,
      failed.map((row) => `${row.name} → ${row.actual}`).join(', '),
    ).toHaveLength(0);
  });
});

describe('Route report (local env)', () => {
  let app: INestApplication;
  let server: ReturnType<INestApplication['getHttpServer']>;
  const results: RouteResult[] = [];

  const runId = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const username = `local_${runId}`;
  const email = `${username}@example.com`;
  const password = 'password123';
  let accessToken = '';

  beforeAll(async () => {
    app = await createLocalEnvApp();
    server = app.getHttpServer();
  });

  afterAll(async () => {
    printReport('MA-Reviews — rotas (local env / Nest + .env real)', results);
    await app?.close();
  });

  async function hitLocal(
    name: string,
    method: 'get' | 'post' | 'put' | 'delete',
    path: string,
    expected: number,
    options?: {
      body?: Record<string, unknown>;
      query?: Record<string, string>;
      auth?: boolean;
    },
  ): Promise<request.Response> {
    const started = performance.now();
    let req = request(server)[method](path);

    if (options?.auth) {
      req = req.set('Authorization', `Bearer ${accessToken}`);
    }
    if (options?.query) {
      req = req.query(options.query);
    }
    if (options?.body) {
      req = req.send(options.body);
    }

    const response = await req;
    const ms = Math.round(performance.now() - started);
    const ok = response.status === expected;
    const detail = ok ? undefined : extractDetail(response.body);

    results.push({
      name,
      method: method.toUpperCase(),
      path,
      expected,
      actual: response.status,
      ms,
      ok,
      detail:
        detail ??
        (ok
          ? undefined
          : response.status === 500
            ? 'Internal server error (veja DATABASE_URL / log do Nest)'
            : undefined),
    });

    return response;
  }

  it('boots Nest with real .env and probes register → login → search', async () => {
    await hitLocal('Health', 'get', '/api/health', 200);

    await hitLocal('Register (invalid)', 'post', '/api/auth/register', 400, {
      body: { email, username: 'ab', password },
    });

    const registered = await hitLocal('Register', 'post', '/api/auth/register', 201, {
      body: { email, username, password },
    });
    accessToken = (registered.body as AuthBody).accessToken ?? '';

    await hitLocal('Login', 'post', '/api/auth/login', 200, {
      body: { identifier: username, password },
    });

    if (accessToken) {
      await hitLocal('Me', 'get', '/api/auth/me', 200, { auth: true });
    }

    await hitLocal('Search books', 'get', '/api/search', 200, {
      query: { q: 'duna', type: 'books' },
    });

    const failed = results.filter((row) => !row.ok);
    expect(
      failed,
      failed
        .map((row) => `${row.name} → ${row.actual}/${row.expected}${row.detail ? ` (${row.detail})` : ''}`)
        .join(' | '),
    ).toHaveLength(0);
  });
});
