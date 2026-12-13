import { Injectable } from '@nestjs/common';
import { ShelfStatus } from '../common/media.types.js';
import { upsertMediaItemFromSnapshot } from '../common/upsert-media-item.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { GetShelfItemQueryDto } from './dto/get-shelf-item-query.dto.js';
import { ListShelfQueryDto } from './dto/list-shelf-query.dto.js';
import { UpsertShelfDto } from './dto/upsert-shelf.dto.js';
import type { ShelfEntryResponse } from './shelf.types.js';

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
} as const;

const shelfEntryInclude = {
  mediaItem: {
    select: mediaItemSelect,
  },
} as const;

@Injectable()
export class ShelfService {
  constructor(private readonly prisma: PrismaService) {}

  async upsertStatus(
    userId: number,
    dto: UpsertShelfDto,
  ): Promise<ShelfEntryResponse> {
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

    const completedAt =
      dto.status === ShelfStatus.COMPLETED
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

  async getForMedia(
    userId: number,
    query: GetShelfItemQueryDto,
  ): Promise<ShelfEntryResponse | null> {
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

  async listForUser(
    userId: number,
    query: ListShelfQueryDto,
  ): Promise<ShelfEntryResponse[]> {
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

  private toResponse(entry: {
    id: number;
    status: ShelfEntryResponse['status'];
    completedAt: Date | null;
    createdAt: Date;
    updatedAt: Date;
    mediaItem: ShelfEntryResponse['mediaItem'];
  }): ShelfEntryResponse {
    return {
      id: entry.id,
      status: entry.status,
      completedAt: entry.completedAt,
      createdAt: entry.createdAt,
      updatedAt: entry.updatedAt,
      mediaItem: entry.mediaItem,
    };
  }
}
