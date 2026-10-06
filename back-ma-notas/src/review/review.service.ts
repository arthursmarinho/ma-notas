import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';

@Injectable()
export class ReviewService {
  constructor(private readonly prisma: PrismaService) {}

  async PostReview(data: CreateReviewDto) {
    return await this.prisma.review.create({
      data,
    });
  }

  async getAllReviews() {
    return await this.prisma.review.findMany();
  }
}
