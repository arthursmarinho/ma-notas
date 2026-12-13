-- Phase 1: MediaItem, ShelfEntry, Review rewrite.
-- NOTE: Drops existing "Review" rows from the pre-MVP title-only model.

CREATE TYPE "MediaType" AS ENUM ('BOOK', 'MOVIE', 'SERIES', 'MUSIC_ALBUM', 'MUSIC_TRACK', 'YOUTUBE');

CREATE TYPE "ShelfStatus" AS ENUM ('WANT_TO_CONSUME', 'IN_PROGRESS', 'COMPLETED');

CREATE TABLE IF NOT EXISTS "User" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "User_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX IF NOT EXISTS "User_username_key" ON "User"("username");

ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;
ALTER TABLE "User" ADD COLUMN IF NOT EXISTS "updatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP;

CREATE TABLE "MediaItem" (
    "id" SERIAL NOT NULL,
    "type" "MediaType" NOT NULL,
    "externalId" TEXT NOT NULL,
    "title" TEXT NOT NULL,
    "description" TEXT,
    "imageUrl" TEXT,
    "creator" TEXT,
    "releaseDate" TEXT,
    "externalRating" DOUBLE PRECISION,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "MediaItem_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "ShelfEntry" (
    "id" SERIAL NOT NULL,
    "status" "ShelfStatus" NOT NULL,
    "userId" INTEGER NOT NULL,
    "mediaItemId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "completedAt" TIMESTAMP(3),

    CONSTRAINT "ShelfEntry_pkey" PRIMARY KEY ("id")
);

DROP TABLE IF EXISTS "Review";

CREATE TABLE "Review" (
    "id" SERIAL NOT NULL,
    "score" INTEGER NOT NULL,
    "body" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "userId" INTEGER NOT NULL,
    "mediaItemId" INTEGER NOT NULL,

    CONSTRAINT "Review_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "MediaItem_externalId_idx" ON "MediaItem"("externalId");

CREATE UNIQUE INDEX "MediaItem_type_externalId_key" ON "MediaItem"("type", "externalId");

CREATE INDEX "ShelfEntry_userId_status_idx" ON "ShelfEntry"("userId", "status");

CREATE INDEX "ShelfEntry_completedAt_idx" ON "ShelfEntry"("completedAt");

CREATE UNIQUE INDEX "ShelfEntry_userId_mediaItemId_key" ON "ShelfEntry"("userId", "mediaItemId");

CREATE INDEX "Review_mediaItemId_idx" ON "Review"("mediaItemId");

CREATE UNIQUE INDEX "Review_userId_mediaItemId_key" ON "Review"("userId", "mediaItemId");

ALTER TABLE "ShelfEntry" ADD CONSTRAINT "ShelfEntry_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "ShelfEntry" ADD CONSTRAINT "ShelfEntry_mediaItemId_fkey" FOREIGN KEY ("mediaItemId") REFERENCES "MediaItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Review" ADD CONSTRAINT "Review_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Review" ADD CONSTRAINT "Review_mediaItemId_fkey" FOREIGN KEY ("mediaItemId") REFERENCES "MediaItem"("id") ON DELETE CASCADE ON UPDATE CASCADE;
