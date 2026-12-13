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
import { normalizeMovieDetail, normalizeSeriesDetail, } from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import { MediaType, } from '../common/media.types.js';
let MovieService = class MovieService {
    configService;
    mediaCache;
    constructor(configService, mediaCache) {
        this.configService = configService;
        this.mediaCache = mediaCache;
    }
    async searchMovie(data) {
        const apiKey = this.configService.get('THE_MOVIE_DB_API_KEY');
        const searchTerms = encodeURIComponent(data.title);
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${searchTerms}&language=pt-BR&api_key=${apiKey}`);
        return response.json();
    }
    async getMovieById(externalId) {
        return this.mediaCache.getOrFetchDetail(MediaType.MOVIE, externalId, () => this.fetchMovieDetail(externalId));
    }
    async getSeriesById(externalId) {
        return this.mediaCache.getOrFetchDetail(MediaType.SERIES, externalId, () => this.fetchSeriesDetail(externalId));
    }
    tmdbKey() {
        return this.configService.get('THE_MOVIE_DB_API_KEY') ?? '';
    }
    async fetchMovieDetail(externalId) {
        const response = await fetch(`https://api.themoviedb.org/3/movie/${encodeURIComponent(externalId)}?language=pt-BR&append_to_response=credits&api_key=${this.tmdbKey()}`);
        if (response.status === 404) {
            throw new NotFoundException(`Movie not found: ${externalId}`);
        }
        if (!response.ok) {
            throw new InternalServerErrorException(`TMDb movie detail failed (${response.status})`);
        }
        const data = (await response.json());
        const item = normalizeMovieDetail(data);
        if (!item) {
            throw new NotFoundException(`Movie not found: ${externalId}`);
        }
        return item;
    }
    async fetchSeriesDetail(externalId) {
        const response = await fetch(`https://api.themoviedb.org/3/tv/${encodeURIComponent(externalId)}?language=pt-BR&api_key=${this.tmdbKey()}`);
        if (response.status === 404) {
            throw new NotFoundException(`Series not found: ${externalId}`);
        }
        if (!response.ok) {
            throw new InternalServerErrorException(`TMDb series detail failed (${response.status})`);
        }
        const data = (await response.json());
        const item = normalizeSeriesDetail(data);
        if (!item) {
            throw new NotFoundException(`Series not found: ${externalId}`);
        }
        return item;
    }
};
MovieService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [ConfigService,
        MediaCacheService])
], MovieService);
export { MovieService };
//# sourceMappingURL=movie.service.js.map