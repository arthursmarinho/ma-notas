import { Module } from '@nestjs/common';
import { ReviewModule } from '../review/review.module.js';
import { ShelfModule } from '../shelf/shelf.module.js';
import { ProfileController } from './profile.controller.js';
import { ProfileService } from './profile.service.js';

@Module({
  imports: [ShelfModule, ReviewModule],
  controllers: [ProfileController],
  providers: [ProfileService],
})
export class ProfileModule {}
