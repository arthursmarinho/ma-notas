import { PrismaService } from '../prisma/prisma.service.js';
import { ReviewService } from '../review/review.service.js';
import { ShelfService } from '../shelf/shelf.service.js';
import type { ProfileResponse } from './profile.types.js';
export declare class ProfileService {
    private readonly prisma;
    private readonly shelfService;
    private readonly reviewService;
    constructor(prisma: PrismaService, shelfService: ShelfService, reviewService: ReviewService);
    getMyProfile(userId: number): Promise<ProfileResponse>;
}
