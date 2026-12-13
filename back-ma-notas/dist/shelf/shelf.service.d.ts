import { PrismaService } from '../prisma/prisma.service.js';
import { GetShelfItemQueryDto } from './dto/get-shelf-item-query.dto.js';
import { ListShelfQueryDto } from './dto/list-shelf-query.dto.js';
import { UpsertShelfDto } from './dto/upsert-shelf.dto.js';
import type { ShelfEntryResponse } from './shelf.types.js';
export declare class ShelfService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    upsertStatus(userId: number, dto: UpsertShelfDto): Promise<ShelfEntryResponse>;
    getForMedia(userId: number, query: GetShelfItemQueryDto): Promise<ShelfEntryResponse | null>;
    listForUser(userId: number, query: ListShelfQueryDto): Promise<ShelfEntryResponse[]>;
    private toResponse;
}
