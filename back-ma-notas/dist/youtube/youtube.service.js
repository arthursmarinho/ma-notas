var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
let YoutubeService = class YoutubeService {
    async searchVideo(query) {
        const apiKey = process.env.GOOGLE_API_KEY;
        const encodedQuery = encodeURIComponent(query.title);
        const response = await fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${apiKey}`);
        const data = await response.json();
        return data;
    }
};
YoutubeService = __decorate([
    Injectable()
], YoutubeService);
export { YoutubeService };
//# sourceMappingURL=youtube.service.js.map