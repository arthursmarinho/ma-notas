var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
let MovieService = class MovieService {
    async searchMovie(data) {
        const apiKey = process.env.THE_MOVIE_DB_API_KEY;
        const searchTerms = encodeURIComponent(data.title);
        const response = await fetch(`https://api.themoviedb.org/3/search/movie?query=${searchTerms}&language=pt-BR&api_key=${apiKey}`);
        const received = await response.json();
        return received;
    }
};
MovieService = __decorate([
    Injectable()
], MovieService);
export { MovieService };
//# sourceMappingURL=movie.service.js.map