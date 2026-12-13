import { MediaType } from '../../common/media.types.js';
export declare class CreateReviewDto {
    type: MediaType;
    externalId: string;
    title: string;
    description?: string | null;
    imageUrl?: string | null;
    creator?: string | null;
    releaseDate?: string | null;
    externalRating?: number | null;
    score: number;
    body: string;
}
