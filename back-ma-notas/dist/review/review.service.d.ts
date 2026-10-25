import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
export declare class ReviewService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    PostReview(data: CreateReviewDto): Promise<{
        review: string;
        id: number;
        title: string;
        score: string;
        userId: number;
        date: Date;
    }>;
    getAllReviews(): Promise<{
        review: string;
        id: number;
        title: string;
        score: string;
        userId: number;
        date: Date;
    }[]>;
}
