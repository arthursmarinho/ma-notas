import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewService } from './review.service.js';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    create(createReviewDto: CreateReviewDto): Promise<{
        title: string;
        score: string;
        review: string;
        date: Date;
        id: number;
        userId: number;
    }>;
    getAll(): Promise<{
        title: string;
        score: string;
        review: string;
        date: Date;
        id: number;
        userId: number;
    }[]>;
}
