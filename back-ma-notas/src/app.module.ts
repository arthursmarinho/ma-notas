import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ReviewService } from './review/review.service.js';
import { ReviewController } from './review/review.controller.js';
import { MovieService } from './movie/movie.service.js';
import { MovieController } from './movie/movie.controller.js';
import { MovieModule } from './movie/movie.module.js';
import { APP_GUARD } from '@nestjs/core';
import { JwtAuthGuard } from './auth/jwt-auth.guard.js';
import { MusicController } from './music/music.controller.js';
import { MusicService } from './music/music.service.js';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    PrismaModule,
    AuthModule,
    MovieModule,
  ],
  controllers: [AppController, ReviewController, MovieController, MusicController],
  providers: [AppService, ReviewService, MovieService, MusicService],
})
@Module({
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
  ],
})
export class AppModule {}
