import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ListReviewsQueryDto } from './dto/list-reviews-query.dto.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import type { ReviewResponse } from './review.types.js';
export declare class ReviewService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createReview(userId: number, dto: CreateReviewDto): Promise<ReviewResponse>;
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
    listReviews(query: ListReviewsQueryDto): Promise<ReviewResponse[]>;
    listForUser(userId: number): Promise<ReviewResponse[]>;
    updateReview(userId: number, reviewId: number, dto: UpdateReviewDto): Promise<ReviewResponse>;
    deleteReview(userId: number, reviewId: number): Promise<void>;
    private toResponse;
    private isUniqueViolation;
}
