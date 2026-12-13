var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { GetMusicDto } from './dto/get-music.dto.js';
import { MusicService } from './music.service.js';
let MusicController = class MusicController {
    musicService;
    constructor(musicService) {
        this.musicService = musicService;
    }
    searchMusic(getMusicDto) {
        return this.musicService.searchMusic(getMusicDto);
    }
    getAlbumById(id) {
        return this.musicService.getAlbumById(id);
    }
    getTrackById(id) {
        return this.musicService.getTrackById(id);
    }
};
__decorate([
    Post('search'),
    __param(0, Body()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [GetMusicDto]),
    __metadata("design:returntype", void 0)
], MusicController.prototype, "searchMusic", null);
__decorate([
    Public(),
    Get('album/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MusicController.prototype, "getAlbumById", null);
__decorate([
    Public(),
    Get('track/:id'),
    __param(0, Param('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MusicController.prototype, "getTrackById", null);
MusicController = __decorate([
    Controller('music'),
    __metadata("design:paramtypes", [MusicService])
], MusicController);
export { MusicController };
//# sourceMappingURL=music.controller.js.map