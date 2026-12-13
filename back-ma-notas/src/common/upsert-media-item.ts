import type { PrismaService } from '../prisma/prisma.service.js';
import type { MediaType } from './media.types.js';

export type MediaItemSnapshot = {
  type: MediaType;
  externalId: string;
  title: string;
  description?: string | null;
  imageUrl?: string | null;
  creator?: string | null;
  releaseDate?: string | null;
  externalRating?: number | null;
};

export async function upsertMediaItemFromSnapshot(
  prisma: PrismaService,
  snapshot: MediaItemSnapshot,
) {
  return prisma.mediaItem.upsert({
    where: {
      type_externalId: {
        type: snapshot.type,
        externalId: snapshot.externalId,
      },
    },
    create: {
      type: snapshot.type,
      externalId: snapshot.externalId,
      title: snapshot.title,
      description: snapshot.description ?? null,
      imageUrl: snapshot.imageUrl ?? null,
      creator: snapshot.creator ?? null,
      releaseDate: snapshot.releaseDate ?? null,
      externalRating: snapshot.externalRating ?? null,
    },
    update: {
      title: snapshot.title,
      description: snapshot.description ?? null,
      imageUrl: snapshot.imageUrl ?? null,
      creator: snapshot.creator ?? null,
      releaseDate: snapshot.releaseDate ?? null,
      externalRating: snapshot.externalRating ?? null,
    },
    select: {
      id: true,
      type: true,
      externalId: true,
      title: true,
      description: true,
      imageUrl: true,
      creator: true,
      releaseDate: true,
      externalRating: true,
    },
  });
}
