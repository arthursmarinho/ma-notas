var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, InternalServerErrorException, NotFoundException, } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { normalizeYoutubeDetail } from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import { MediaType, } from '../common/media.types.js';
let YoutubeService = class YoutubeService {
    configService;
    mediaCache;
    constructor(configService, mediaCache) {
        this.configService = configService;
        this.mediaCache = mediaCache;
    }
    async searchVideo(query) {
        const apiKey = this.configService.get('GOOGLE_API_KEY');
        const encodedQuery = encodeURIComponent(query.title);
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${apiKey}`);
        return response.json();
    }
    async getById(externalId) {
        return this.mediaCache.getOrFetchDetail(MediaType.YOUTUBE, externalId, () => this.fetchVideoDetail(externalId));
    }
    async fetchVideoDetail(externalId) {
        const apiKey = this.configService.get('GOOGLE_API_KEY') ?? '';
        const response = await fetch(`https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${encodeURIComponent(externalId)}&key=${apiKey}`);
        if (!response.ok) {
            throw new InternalServerErrorException(`YouTube detail failed (${response.status})`);
        }
        const data = (await response.json());
        if (data.error) {
            const reason = data.error.errors?.[0]?.reason;
            if (reason === 'keyInvalid' || reason === 'badRequest') {
                throw new InternalServerErrorException('YouTube detail failed (invalid API key)');
            }
            throw new InternalServerErrorException(data.error.message ?? 'YouTube detail failed');
        }
        const raw = data.items?.[0];
        const item = raw ? normalizeYoutubeDetail(raw) : null;
        if (!item) {
            throw new NotFoundException(`YouTube video not found: ${externalId}`);
        }
        return item;
    }
};
YoutubeService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService,
        MediaCacheService])
], YoutubeService);
export { YoutubeService };
//# sourceMappingURL=youtube.service.js.map