import {
  BadRequestException,
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { upsertMediaItemFromSnapshot } from '../common/upsert-media-item.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ListReviewsQueryDto } from './dto/list-reviews-query.dto.js';
import { UpdateReviewDto } from './dto/update-review.dto.js';
import type { ReviewResponse } from './review.types.js';

const reviewInclude = {
  user: {
    select: {
      id: true,
      username: true,
    },
  },
  mediaItem: {
    select: {
      id: true,
      type: true,
      externalId: true,
      title: true,
      description: true,
      imageUrl: true,
      creator: true,
      releaseDate: true,
      externalRating: true,
    },
  },
} as const;

@Injectable()
export class ReviewService {
  constructor(private readonly prisma: PrismaService) {}

  async createReview(
    userId: number,
    dto: CreateReviewDto,
  ): Promise<ReviewResponse> {
    const mediaItem = await upsertMediaItemFromSnapshot(this.prisma, {
      type: dto.type,
      externalId: dto.externalId,
      title: dto.title,
      description: dto.description,
      imageUrl: dto.imageUrl,
      creator: dto.creator,
      releaseDate: dto.releaseDate,
      externalRating: dto.externalRating,
    });

    const existing = await this.prisma.review.findUnique({
      where: {
        userId_mediaItemId: {
          userId,
          mediaItemId: mediaItem.id,
        },
      },
      select: { id: true },
    });

    if (existing) {
      throw new ConflictException('You already reviewed this media item');
    }

    try {
      const review = await this.prisma.review.create({
        data: {
          score: dto.score,
          body: dto.body.trim(),
          userId,
          mediaItemId: mediaItem.id,
        },
        include: reviewInclude,
      });

      return this.toResponse(review);
    } catch (error) {
      if (this.isUniqueViolation(error)) {
        throw new ConflictException('You already reviewed this media item');
      }
      throw error;
    }
  }

  async listLastReviewed() {
    const obj = await this.prisma.review.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
    });

    return obj;
  }

  async listReviews(query: ListReviewsQueryDto): Promise<ReviewResponse[]> {
    const hasType = query.type !== undefined;
    const hasExternalId = query.externalId !== undefined;

    if (hasType !== hasExternalId) {
      throw new BadRequestException(
        'type and externalId must be provided together',
      );
    }

    let mediaItemId: number | undefined;

    if (hasType && hasExternalId && query.type && query.externalId) {
      const mediaItem = await this.prisma.mediaItem.findUnique({
        where: {
          type_externalId: {
            type: query.type,
            externalId: query.externalId,
          },
        },
        select: { id: true },
      });

      if (!mediaItem) {
        return [];
      }

      mediaItemId = mediaItem.id;
    }

    const reviews = await this.prisma.review.findMany({
      where: mediaItemId !== undefined ? { mediaItemId } : undefined,
      include: reviewInclude,
      orderBy: { createdAt: 'desc' },
    });

    return reviews.map((review) => this.toResponse(review));
  }

  async listForUser(userId: number): Promise<ReviewResponse[]> {
    const reviews = await this.prisma.review.findMany({
      where: { userId },
      include: reviewInclude,
      orderBy: { createdAt: 'desc' },
    });

    return reviews.map((review) => this.toResponse(review));
  }

  async updateReview(
    userId: number,
    reviewId: number,
    dto: UpdateReviewDto,
  ): Promise<ReviewResponse> {
    const review = await this.prisma.review.findUnique({
      where: { id: reviewId },
      select: { id: true, userId: true },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.userId !== userId) {
      throw new ForbiddenException('You can only update your own reviews');
    }

    if (dto.score === undefined && dto.body === undefined) {
      const current = await this.prisma.review.findUniqueOrThrow({
        where: { id: reviewId },
        include: reviewInclude,
      });
      return this.toResponse(current);
    }

    const updated = await this.prisma.review.update({
      where: { id: reviewId },
      data: {
        ...(dto.score !== undefined ? { score: dto.score } : {}),
        ...(dto.body !== undefined ? { body: dto.body.trim() } : {}),
      },
      include: reviewInclude,
    });

    return this.toResponse(updated);
  }

  async deleteReview(userId: number, reviewId: number): Promise<void> {
    const review = await this.prisma.review.findUnique({
      where: { id: reviewId },
      select: { id: true, userId: true },
    });

    if (!review) {
      throw new NotFoundException('Review not found');
    }

    if (review.userId !== userId) {
      throw new ForbiddenException('You can only delete your own reviews');
    }

    await this.prisma.review.delete({ where: { id: reviewId } });
  }

  private toResponse(review: {
    id: number;
    score: number;
    body: string;
    createdAt: Date;
    updatedAt: Date;
    user: ReviewResponse['user'];
    mediaItem: ReviewResponse['mediaItem'];
  }): ReviewResponse {
    return {
      id: review.id,
      score: review.score,
      body: review.body,
      createdAt: review.createdAt,
      updatedAt: review.updatedAt,
      user: review.user,
      mediaItem: review.mediaItem,
    };
  }

  private isUniqueViolation(error: unknown): boolean {
    return (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 'P2002'
    );
  }
}
