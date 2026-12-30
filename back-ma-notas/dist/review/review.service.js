var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException, } from '@nestjs/common';
import { upsertMediaItemFromSnapshot } from '../common/upsert-media-item.js';
import { PrismaService } from '../prisma/prisma.service.js';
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
};
let ReviewService = class ReviewService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createReview(userId, dto) {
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
        }
        catch (error) {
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
    async listReviews(query) {
        const hasType = query.type !== undefined;
        const hasExternalId = query.externalId !== undefined;
        if (hasType !== hasExternalId) {
            throw new BadRequestException('type and externalId must be provided together');
        }
        let mediaItemId;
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
    async listForUser(userId) {
        const reviews = await this.prisma.review.findMany({
            where: { userId },
            include: reviewInclude,
            orderBy: { createdAt: 'desc' },
        });
        return reviews.map((review) => this.toResponse(review));
    }
    async updateReview(userId, reviewId, dto) {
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
    async deleteReview(userId, reviewId) {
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
    toResponse(review) {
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
    isUniqueViolation(error) {
        return (typeof error === 'object' &&
            error !== null &&
            'code' in error &&
            error.code === 'P2002');
    }
};
ReviewService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], ReviewService);
export { ReviewService };
//# sourceMappingURL=review.service.js.map