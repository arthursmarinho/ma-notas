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
export declare function upsertMediaItemFromSnapshot(prisma: PrismaService, snapshot: MediaItemSnapshot): Promise<{
    id: number;
    type: import("../generated/prisma/enums.js").MediaType;
    externalId: string;
    title: string;
    description: string | null;
    imageUrl: string | null;
    creator: string | null;
    releaseDate: string | null;
    externalRating: number | null;
}>;
