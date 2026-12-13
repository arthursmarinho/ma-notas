var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ShelfStatus } from '../common/media.types.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { ReviewService } from '../review/review.service.js';
import { ShelfService } from '../shelf/shelf.service.js';
let ProfileService = class ProfileService {
    prisma;
    shelfService;
    reviewService;
    constructor(prisma, shelfService, reviewService) {
        this.prisma = prisma;
        this.shelfService = shelfService;
        this.reviewService = reviewService;
    }
    async getMyProfile(userId) {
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
};
ProfileService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        ShelfService,
        ReviewService])
], ProfileService);
export { ProfileService };
//# sourceMappingURL=profile.service.js.map