import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewService } from './review.service.js';
export declare class ReviewController {
    private readonly reviewService;
    constructor(reviewService: ReviewService);
    create(createReviewDto: CreateReviewDto): Promise<{
        review: string;
        title: string;
        score: string;
        date: Date;
        id: number;
    }>;
    getAll(): Promise<{
        review: string;
        title: string;
        score: string;
        date: Date;
        id: number;
    }[]>;
}
