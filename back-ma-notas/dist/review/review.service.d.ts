import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
export declare class ReviewService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    PostReview(data: CreateReviewDto): Promise<{
        review: string;
        title: string;
        score: string;
        date: Date;
        id: number;
    }>;
    getAllReviews(): Promise<{
        review: string;
        title: string;
        score: string;
        date: Date;
        id: number;
    }[]>;
}
