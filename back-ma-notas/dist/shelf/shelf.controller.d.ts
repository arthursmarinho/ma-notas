import type { JwtPayload } from '../auth/auth.types.js';
import { GetShelfItemQueryDto } from './dto/get-shelf-item-query.dto.js';
import { ListShelfQueryDto } from './dto/list-shelf-query.dto.js';
import { UpsertShelfDto } from './dto/upsert-shelf.dto.js';
import { ShelfService } from './shelf.service.js';
export declare class ShelfController {
    private readonly shelfService;
    constructor(shelfService: ShelfService);
    upsert(user: JwtPayload, dto: UpsertShelfDto): Promise<import("./shelf.types.js").ShelfEntryResponse>;
    getItem(user: JwtPayload, query: GetShelfItemQueryDto): Promise<import("./shelf.types.js").ShelfEntryResponse | null>;
    list(user: JwtPayload, query: ListShelfQueryDto): Promise<import("./shelf.types.js").ShelfEntryResponse[]>;
}
