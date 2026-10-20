import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
export declare class ReviewService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    PostReview(data: CreateReviewDto): Promise<{
        title: string;
        score: string;
        review: string;
        date: Date;
        id: number;
        userId: number;
    }>;
    getAllReviews(): Promise<{
        title: string;
        score: string;
        review: string;
        date: Date;
        id: number;
        userId: number;
    }[]>;
}
