# vivo-api

NestJS backend with Prisma, configured for [Supabase](https://supabase.com) Postgres.

## Setup

```bash
cd vivo-api
npm install
```

Fill the empty keys in `.env` from your Supabase project:

| Variable | Where to find it |
| --- | --- |
| `SUPABASE_URL` | Project Settings → API → Project URL |
| `SUPABASE_ANON_KEY` | Project Settings → API → anon public |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API → service_role |
| `SUPABASE_JWT_SECRET` | Project Settings → API → JWT Secret |
| `DATABASE_URL` | Project Settings → Database → URI (Transaction pooler, port **6543**) |
| `DIRECT_URL` | Project Settings → Database → URI (Direct / Session, port **5432**) |

`DATABASE_URL` should include `?pgbouncer=true` when using the pooler.

Then apply the schema and start the API:

```bash
npm run prisma:migrate
npm run start:dev
```

The API listens on `http://localhost:3001/api`. CORS is open to the Next.js app at `http://localhost:3000`.

## Routes

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api` | API status |
| `GET` | `/api/health` | Health check |
| `GET` | `/api/profiles` | List profiles |
| `GET` | `/api/profiles/:id` | Get a profile |
| `POST` | `/api/profiles` | Create a profile (`email`, optional `name`) |

## Scripts

```bash
npm run start:dev      # watch mode
npm run prisma:generate
npm run prisma:migrate
npm run prisma:studio
```
