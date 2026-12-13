# Phase 1 migration notes

Migration `20260311195200_phase1_media_shelf_review` was **authored in-repo** but **not applied** during Phase 1 implementation because Prisma could not connect:

```text
FATAL: (ENOTFOUND) tenant/user postgres.… not found
```

Fix `DIRECT_URL` / `DATABASE_URL` in `.env`, then apply:

```bash
cd back-ma-notas
npm run prisma:migrate
# or, once credentials work:
npx prisma migrate deploy
```

The SQL **drops and recreates** `Review` (old title-only rows cannot map to `MediaItem`). Users table is kept; `createdAt` / `updatedAt` are added if missing.

If this database never had tables and you prefer a clean history, you can instead run `npx prisma migrate reset` after fixing credentials (destructive).
