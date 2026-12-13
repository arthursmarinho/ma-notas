# MA-Reviews UI (`front-ma-notas`)

Next.js (App Router) frontend for **MA-Reviews** — editorial PT-BR UI for search, media detail, JWT auth, shelves, reviews, and profile.

Design guidance and MVP boundaries live in [`AGENTS.md`](./AGENTS.md).

## Setup

```bash
cd front-ma-notas
cp .env.example .env.local
npm install
npm run dev
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | Nest API base including `/api` (default `http://localhost:3001/api`) |

Open [http://localhost:3000](http://localhost:3000). Backend must be running for search/auth/shelf/review/profile.

## Main routes

| Path | Notes |
| --- | --- |
| `/` | Home + unified search |
| `/book/[id]`, `/movie/[id]`, `/music/[id]`, `/youtube/[id]` | Detail (shelf + reviews) |
| `/login`, `/register` | Auth (JWT cookie `token`) |
| `/perfil` | Shelves by status, review history, monthly completions (auth required) |

## Demo path

1. Search → open a result  
2. Register / login (Navbar)  
3. Set shelf status on the detail page  
4. Publish a review  
5. Open **Perfil** → check **Concluídos este mês**

## Scripts

```bash
npm run dev
npm run build
npm run lint
```

## Notes

- Auth token is stored in a cookie and attached via the Axios interceptor in `services/api.ts`.
- Media detail fetch uses server-side `fetch` against the Nest detail proxies (Redis-cached upstream).
- No V2 social/gamification UI is included — see `AGENTS.md` §6.
