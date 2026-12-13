import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ShelfStatus } from '../common/media.types.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ReviewService } from '../review/review.service.js';
import { ShelfService } from '../shelf/shelf.service.js';
import type { ProfileResponse } from './profile.types.js';

@Injectable()
export class ProfileService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly shelfService: ShelfService,
    private readonly reviewService: ReviewService,
  ) {}

  async getMyProfile(userId: number): Promise<ProfileResponse> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, username: true },
    });

    if (!user) {
      throw new UnauthorizedException('Invalid token');
    }

    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth() + 1;
    const rangeStart = new Date(year, now.getMonth(), 1);
    const rangeEnd = new Date(year, now.getMonth() + 1, 1);

    const [shelves, reviews, monthlyCompletions] = await Promise.all([
      this.shelfService.listForUser(userId, {}),
      this.reviewService.listForUser(userId),
      this.prisma.shelfEntry.count({
        where: {
          userId,
          status: ShelfStatus.COMPLETED,
          completedAt: {
            gte: rangeStart,
            lt: rangeEnd,
          },
        },
      }),
    ]);

    return {
      user,
      monthlyCompletions,
      month: { year, month },
      shelves,
      reviews,
    };
  }
}
