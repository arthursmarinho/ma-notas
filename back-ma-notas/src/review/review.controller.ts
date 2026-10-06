import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewService } from './review.service.js';

@Controller('review')
export class ReviewController {
  constructor(private readonly reviewService: ReviewService) {}

  @Post('new-review')
  create(@Body() createReviewDto: CreateReviewDto) {
    return this.reviewService.PostReview(createReviewDto);
  }

  @Get()
  getAll() {
    return this.reviewService.getAllReviews();
  }
}
