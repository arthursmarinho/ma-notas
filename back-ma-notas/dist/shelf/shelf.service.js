var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { ShelfStatus } from '../common/media.types.js';
import { upsertMediaItemFromSnapshot } from '../common/upsert-media-item.js';
import { PrismaService } from '../prisma/prisma.service.js';
const mediaItemSelect = {
    id: true,
    type: true,
    externalId: true,
    title: true,
    description: true,
    imageUrl: true,
    creator: true,
    releaseDate: true,
    externalRating: true,
};
const shelfEntryInclude = {
    mediaItem: {
        select: mediaItemSelect,
    },
};
let ShelfService = class ShelfService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async upsertStatus(userId, dto) {
        const mediaItem = await upsertMediaItemFromSnapshot(this.prisma, {
            type: dto.type,
            externalId: dto.externalId,
            title: dto.title,
            description: dto.description,
            imageUrl: dto.imageUrl,
            creator: dto.creator,
            releaseDate: dto.releaseDate,
            externalRating: dto.externalRating,
        });
        const existing = await this.prisma.shelfEntry.findUnique({
            where: {
                userId_mediaItemId: {
                    userId,
                    mediaItemId: mediaItem.id,
                },
            },
            select: { status: true, completedAt: true },
        });
        const completedAt = dto.status === ShelfStatus.COMPLETED
            ? existing?.status === ShelfStatus.COMPLETED
                ? existing.completedAt
                : new Date()
            : null;
        const entry = await this.prisma.shelfEntry.upsert({
            where: {
                userId_mediaItemId: {
                    userId,
                    mediaItemId: mediaItem.id,
                },
            },
            create: {
                userId,
                mediaItemId: mediaItem.id,
                status: dto.status,
                completedAt,
            },
            update: {
                status: dto.status,
                completedAt,
            },
            include: shelfEntryInclude,
        });
        return this.toResponse(entry);
    }
    async getForMedia(userId, query) {
        const mediaItem = await this.prisma.mediaItem.findUnique({
            where: {
                type_externalId: {
                    type: query.type,
                    externalId: query.externalId,
                },
            },
            select: { id: true },
        });
        if (!mediaItem) {
            return null;
        }
        const entry = await this.prisma.shelfEntry.findUnique({
            where: {
                userId_mediaItemId: {
                    userId,
                    mediaItemId: mediaItem.id,
                },
            },
            include: shelfEntryInclude,
        });
        return entry ? this.toResponse(entry) : null;
    }
    async listForUser(userId, query) {
        const entries = await this.prisma.shelfEntry.findMany({
            where: {
                userId,
                ...(query.status ? { status: query.status } : {}),
            },
            include: shelfEntryInclude,
            orderBy: [{ updatedAt: 'desc' }],
        });
        return entries.map((entry) => this.toResponse(entry));
    }
    toResponse(entry) {
        return {
            id: entry.id,
            status: entry.status,
            completedAt: entry.completedAt,
            createdAt: entry.createdAt,
            updatedAt: entry.updatedAt,
            mediaItem: entry.mediaItem,
        };
    }
};
ShelfService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ShelfService);
export { ShelfService };
//# sourceMappingURL=shelf.service.js.map