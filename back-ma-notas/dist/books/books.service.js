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
import { normalizeBookDetail } from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import { MediaType, } from '../common/media.types.js';
let BooksService = class BooksService {
    configService;
    mediaCache;
    constructor(configService, mediaCache) {
        this.configService = configService;
        this.mediaCache = mediaCache;
    }
    async searchBook(data) {
        const apiKey = this.configService.get('GOOGLE_API_KEY');
        const encodedQuery = encodeURIComponent(data.title);
        const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${apiKey}`);
        return response.json();
    }
    async getById(externalId) {
        return this.mediaCache.getOrFetchDetail(MediaType.BOOK, externalId, () => this.fetchBookDetail(externalId));
    }
    async fetchBookDetail(externalId) {
        const apiKey = this.configService.get('GOOGLE_API_KEY') ?? '';
        const response = await fetch(`https://www.googleapis.com/books/v1/volumes/${encodeURIComponent(externalId)}?key=${apiKey}`);
        if (response.status === 404) {
            throw new NotFoundException(`Book not found: ${externalId}`);
        }
        if (!response.ok) {
            throw new InternalServerErrorException(`Google Books detail failed (${response.status})`);
        }
        const data = (await response.json());
        const item = normalizeBookDetail(data);
        if (!item) {
            throw new NotFoundException(`Book not found: ${externalId}`);
        }
        return item;
    }
};
BooksService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService,
        MediaCacheService])
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map