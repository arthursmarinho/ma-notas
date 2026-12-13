var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SearchService_1;
import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { RedisService } from '../redis/redis.service.js';
import { normalizeAlbums, normalizeBooks, normalizeMovies, normalizeSeries, normalizeTracks, normalizeYoutube, } from './search.normalizers.js';
const SEARCH_CACHE_TTL_SECONDS = 300;
const SEARCH_CACHE_PREFIX = 'search:v1';
const RESULTS_PER_PROVIDER = 5;
let SearchService = SearchService_1 = class SearchService {
    redis;
    configService;
    logger = new Logger(SearchService_1.name);
    constructor(redis, configService) {
        this.redis = redis;
        this.configService = configService;
    }
    async search(query, type = 'all') {
        const normalizedQuery = query.trim();
        const category = type || 'all';
        const cacheKey = this.buildCacheKey(normalizedQuery, category);
        const cached = await this.redis.getJson(cacheKey);
        if (cached) {
            return {
                ...cached,
                cached: true,
                providerErrors: cached.providerErrors ?? [],
            };
        }
        const { results, providerErrors } = await this.fetchProviders(normalizedQuery, category);
        const response = {
            query: normalizedQuery,
            category,
            results,
            cached: false,
            providerErrors,
        };
        const shouldCache = results.length > 0 || providerErrors.length === 0;
        if (shouldCache) {
            await this.redis.setJson(cacheKey, response, SEARCH_CACHE_TTL_SECONDS);
        }
        return response;
    }
    buildCacheKey(query, category) {
        const normalized = query.toLowerCase().replace(/\s+/g, ' ').trim();
        return `${SEARCH_CACHE_PREFIX}:${category}:${encodeURIComponent(normalized)}`;
    }
    async fetchProviders(query, category) {
        const encodedQuery = encodeURIComponent(query);
        const googleApiKey = this.configService.get('GOOGLE_API_KEY') ?? '';
        const tmdbApiKey = this.configService.get('THE_MOVIE_DB_API_KEY') ?? '';
        const tasks = [];
        if (category === 'all' || category === 'books') {
            tasks.push(() => this.searchBooks(encodedQuery, googleApiKey));
        }
        if (category === 'all' || category === 'movies') {
            tasks.push(() => this.searchMovies(encodedQuery, tmdbApiKey));
            tasks.push(() => this.searchSeries(encodedQuery, tmdbApiKey));
        }
        if (category === 'all' || category === 'music') {
            tasks.push(() => this.searchTracks(encodedQuery));
            tasks.push(() => this.searchAlbums(encodedQuery));
        }
        if (category === 'all' || category === 'youtube') {
            tasks.push(() => this.searchYoutube(encodedQuery, googleApiKey));
        }
        const settled = await Promise.allSettled(tasks.map((task) => task()));
        const results = [];
        const providerErrors = [];
        for (const outcome of settled) {
            if (outcome.status === 'fulfilled') {
                results.push(...outcome.value.items);
                continue;
            }
            const message = outcome.reason instanceof Error
                ? outcome.reason.message
                : String(outcome.reason);
            providerErrors.push(message);
            this.logger.warn(`Search provider failed: ${message}`);
        }
        return { results, providerErrors };
    }
    async searchBooks(encodedQuery, apiKey) {
        if (!apiKey) {
            throw new Error('books: missing GOOGLE_API_KEY');
        }
        const data = await this.fetchJson(`https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${apiKey}`, 'books');
        return {
            name: 'books',
            items: normalizeBooks(data.items, RESULTS_PER_PROVIDER),
        };
    }
    async searchMovies(encodedQuery, apiKey) {
        if (!apiKey) {
            throw new Error('movies: missing THE_MOVIE_DB_API_KEY');
        }
        const data = await this.fetchJson(`https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&language=pt-BR&api_key=${apiKey}`, 'movies');
        return {
            name: 'movies',
            items: normalizeMovies(data.results, RESULTS_PER_PROVIDER),
        };
    }
    async searchSeries(encodedQuery, apiKey) {
        if (!apiKey) {
            throw new Error('series: missing THE_MOVIE_DB_API_KEY');
        }
        const data = await this.fetchJson(`https://api.themoviedb.org/3/search/tv?query=${encodedQuery}&language=pt-BR&api_key=${apiKey}`, 'series');
        return {
            name: 'series',
            items: normalizeSeries(data.results, RESULTS_PER_PROVIDER),
        };
    }
    async searchTracks(encodedQuery) {
        const data = await this.fetchJson(`https://api.deezer.com/search?q=${encodedQuery}`, 'tracks');
        return {
            name: 'tracks',
            items: normalizeTracks(data.data, RESULTS_PER_PROVIDER),
        };
    }
    async searchAlbums(encodedQuery) {
        const data = await this.fetchJson(`https://api.deezer.com/search/album?q=${encodedQuery}`, 'albums');
        return {
            name: 'albums',
            items: normalizeAlbums(data.data, RESULTS_PER_PROVIDER),
        };
    }
    async searchYoutube(encodedQuery, apiKey) {
        if (!apiKey) {
            throw new Error('youtube: missing GOOGLE_API_KEY');
        }
        const data = await this.fetchJson(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${apiKey}`, 'youtube');
        return {
            name: 'youtube',
            items: normalizeYoutube(data.items, RESULTS_PER_PROVIDER),
        };
    }
    async fetchJson(url, provider) {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`${provider} returned HTTP ${response.status} ${response.statusText}`);
        }
        return (await response.json());
    }
};
SearchService = SearchService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [RedisService,
        ConfigService])
], SearchService);
export { SearchService };
//# sourceMappingURL=search.service.js.map