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
import { normalizeAlbumDetail, normalizeTrackDetail, } from '../common/detail.normalizers.js';
import { MediaCacheService } from '../common/media-cache.service.js';
import { MediaType, } from '../common/media.types.js';
let MusicService = class MusicService {
    mediaCache;
    constructor(mediaCache) {
        this.mediaCache = mediaCache;
    }
    async searchMusic(data) {
        const encodedQuery = encodeURIComponent(data.title);
        const [tracksResponse, albumsResponse] = await Promise.all([
            fetch(`https://api.deezer.com/search?q=${encodedQuery}`),
            fetch(`https://api.deezer.com/search/album?q=${encodedQuery}`),
        ]);
        const tracksData = await tracksResponse.json();
        const albumsData = await albumsResponse.json();
        return {
            tracks: tracksData.data || [],
            albums: albumsData.data || [],
        };
    }
    async getTrackById(externalId) {
        return this.mediaCache.getOrFetchDetail(MediaType.MUSIC_TRACK, externalId, () => this.fetchTrackDetail(externalId));
    }
    async getAlbumById(externalId) {
        return this.mediaCache.getOrFetchDetail(MediaType.MUSIC_ALBUM, externalId, () => this.fetchAlbumDetail(externalId));
    }
    async fetchTrackDetail(externalId) {
        const response = await fetch(`https://api.deezer.com/track/${encodeURIComponent(externalId)}`);
        if (!response.ok) {
            throw new InternalServerErrorException(`Deezer track detail failed (${response.status})`);
        }
        const data = (await response.json());
        const item = normalizeTrackDetail(data);
        if (!item) {
            throw new NotFoundException(`Track not found: ${externalId}`);
        }
        return item;
    }
    async fetchAlbumDetail(externalId) {
        const response = await fetch(`https://api.deezer.com/album/${encodeURIComponent(externalId)}`);
        if (!response.ok) {
            throw new InternalServerErrorException(`Deezer album detail failed (${response.status})`);
        }
        const data = (await response.json());
        const item = normalizeAlbumDetail(data);
        if (!item) {
            throw new NotFoundException(`Album not found: ${externalId}`);
        }
        return item;
    }
};
MusicService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [MediaCacheService])
], MusicService);
export { MusicService };
//# sourceMappingURL=music.service.js.map