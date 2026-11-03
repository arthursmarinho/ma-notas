var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
let SearchService = class SearchService {
    async Search(query) {
        const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
        const MOVIE_API_KEY = process.env.THE_MOVIE_DB_API_KEY;
        const encodedQuery = encodeURIComponent(query);
        const [tracksResponse, albumsResponse, moviesResponse, booksResponse, videosResponse,] = await Promise.all([
            fetch(`https://api.deezer.com/search?q=${encodedQuery}`),
            fetch(`https://api.deezer.com/search/album?q=${encodedQuery}`),
            fetch(`https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&language=pt-BR&api_key=${MOVIE_API_KEY}`),
            fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${GOOGLE_API_KEY}`),
            fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${GOOGLE_API_KEY}`),
        ]);
        const tracksData = await tracksResponse.json();
        const albumsData = await albumsResponse.json();
        const booksData = await booksResponse.json();
        const videosData = await videosResponse.json();
        const moviesData = await moviesResponse.json();
        return {
            tracks: (tracksData.data || []).slice(0, 5),
            albums: (albumsData.data || []).slice(0, 5),
            books: (booksData.items || []).slice(0, 5),
            movies: (moviesData.results || []).slice(0, 5),
            videos: (videosData.items || []).slice(0, 5),
        };
    }
};
SearchService = __decorate([
    Injectable()
], SearchService);
export { SearchService };
//# sourceMappingURL=search.service.js.map