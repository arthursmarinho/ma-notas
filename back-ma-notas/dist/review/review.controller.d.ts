import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewService } from './review.service.js';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    create(createReviewDto: CreateReviewDto): Promise<{
        review: string;
        id: number;
        title: string;
        score: string;
        userId: number;
        date: Date;
    }>;
    getAll(): Promise<{
        review: string;
        id: number;
        title: string;
        score: string;
        userId: number;
        date: Date;
    }[]>;
}
