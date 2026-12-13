import { MediaType, ShelfStatus } from '../../common/media.types.js';
export declare class UpsertShelfDto {
    type: MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    status: ShelfStatus;
}
