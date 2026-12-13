# MA-Reviews API (`back-ma-notas`)

NestJS backend for **MA-Reviews**: JWT auth, Prisma/Postgres, Redis cache for external search/metadata, and shelf/review/profile domain APIs.

## Setup

```bash
cd back-ma-notas
npm install
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `JWT_SECRET` | Signs register/login access tokens |
| `DATABASE_URL` | Prisma runtime Postgres URL (pooler OK) |
| `DIRECT_URL` | Prisma migrate / CLI URL (direct/session) |
| `REDIS_URL` | Redis for search & metadata cache (e.g. `redis://127.0.0.1:6379`) |
| `GOOGLE_API_KEY` | Google Books + YouTube Data API |
| `THE_MOVIE_DB_API_KEY` | TMDb movies/series |
| `PORT` | API port (default `3001`) |
| `CORS_ORIGIN` | Allowed frontend origin(s), comma-separated |

Search results are cached in Redis only — never written to Postgres. `MediaItem` rows are created only when a user shelves or reviews an item.

```bash
npm run prisma:migrate   # requires working DATABASE_URL / DIRECT_URL
npm run start:dev
```

API base: `http://localhost:3001/api`  
Health: `GET /api` or `GET /api/health` → `{ "name": "ma-reviews-api", "status": "ok" }`

If migrate failed earlier, see [`prisma/MIGRATION_NOTES.md`](./prisma/MIGRATION_NOTES.md).

## External API / Redis behaviour

- Provider failures (missing keys, HTTP errors) are isolated: search returns **partial** results + `providerErrors[]`.
- Redis down or unset → cache is skipped (no-op); search/detail still hit upstream APIs.
- Deezer music search needs no API key.

## Main routes

| Area | Methods |
| --- | --- |
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/me` |
| Search | `GET /search?q=&type=` (public) |
| Detail | `GET /books/:id`, `/movie/:id`, `/movie/tv/:id`, `/music/album/:id`, `/music/track/:id`, `/youtube/:id` (public) |
| Shelf | `PUT /shelf`, `GET /shelf`, `GET /shelf/item` (JWT) |
| Review | `POST /review`, `GET /review?type=&externalId=`, `PUT /review/:id`, `DELETE /review/:id` |
| Profile | `GET /profile/me` (JWT) |

## Curl smoke checklist

```bash
BASE=http://localhost:3001/api

# Health
curl -s "$BASE/health"

# Search (works without DB; needs Redis optional + provider keys for full coverage)
curl -s "$BASE/search?q=dune&type=all" | head -c 400; echo

# Register / login (needs migrated Postgres)
curl -s -X POST "$BASE/auth/register" \
  -H 'Content-Type: application/json' \
  -d '{"username":"demo_user","password":"password1"}'

TOKEN=$(curl -s -X POST "$BASE/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"username":"demo_user","password":"password1"}' \
  | python3 -c "import sys,json; print(json.load(sys.stdin).get('accessToken',''))")

curl -s "$BASE/auth/me" -H "Authorization: Bearer $TOKEN"

# Shelf (replace type/externalId/title with a real search hit)
curl -s -X PUT "$BASE/shelf" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"type":"BOOK","externalId":"demo-id","title":"Demo","status":"COMPLETED"}'

# Review
curl -s -X POST "$BASE/review" \
  -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/json' \
  -d '{"type":"BOOK","externalId":"demo-id","title":"Demo","score":5,"body":"Ótimo."}'

curl -s "$BASE/review?type=BOOK&externalId=demo-id"

# Profile metric
curl -s "$BASE/profile/me" -H "Authorization: Bearer $TOKEN"
```

## Scripts

```bash
npm run start:dev
npm run build
npm run prisma:generate
npm run prisma:migrate
npm run prisma:studio
```
