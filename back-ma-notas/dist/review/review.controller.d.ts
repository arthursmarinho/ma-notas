import type { JwtPayload } from '../auth/auth.types.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ListReviewsQueryDto } from './dto/list-reviews-query.dto.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import { ReviewService } from './review.service.js';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    create(user: JwtPayload, createReviewDto: CreateReviewDto): Promise<import("./review.types.js").ReviewResponse>;
    list(query: ListReviewsQueryDto): Promise<import("./review.types.js").ReviewResponse[]>;
    listLastReviewed(): Promise<{
        id: number;
        createdAt: Date;
        updatedAt: Date;
        score: number;
        body: string;
        movieTitle: string;
        userId: number;
        mediaItemId: number;
    }[]>;
    update(user: JwtPayload, id: number, updateReviewDto: UpdateReviewDto): Promise<import("./review.types.js").ReviewResponse>;
    remove(user: JwtPayload, id: number): Promise<void>;
}
