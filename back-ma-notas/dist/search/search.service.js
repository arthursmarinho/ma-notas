var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
let SearchService = class SearchService {
    async Search(query, categories) {
        const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
        const MOVIE_API_KEY = process.env.THE_MOVIE_DB_API_KEY;
        const encodedQuery = encodeURIComponent(query);
        const requests = [];
        if (categories.includes('youtube')) {
            requests.push({
                category: 'youtube',
                promise: fetch(`https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${GOOGLE_API_KEY}`),
            });
        }
        if (categories.includes('musics')) {
            requests.push({
                category: 'tracks',
                promise: fetch(`https://api.deezer.com/search?q=${encodedQuery}`),
            }, {
                category: 'albums',
                promise: fetch(`https://api.deezer.com/search/album?q=${encodedQuery}`),
            });
        }
        if (categories.includes('movies')) {
            requests.push({
                category: 'movies',
                promise: fetch(`https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&language=pt-BR&api_key=${MOVIE_API_KEY}`),
            });
        }
        if (categories.includes('books')) {
            requests.push({
                category: 'books',
                promise: fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${GOOGLE_API_KEY}`),
            });
        }
        const responses = await Promise.all(requests.map(async (req) => ({
            category: req.category,
            data: await req.promise.then((res) => res.json()),
        })));
        const result = {
            tracks: [],
            albums: [],
            books: [],
            movies: [],
            videos: [],
        };
        for (const res of responses) {
            switch (res.category) {
                case 'tracks':
                    result.tracks = (res.data.data || []).slice(0, 5);
                    break;
                case 'albums':
                    result.albums = (res.data.data || []).slice(0, 5);
                    break;
                case 'books':
                    result.books = (res.data.items || []).slice(0, 5);
                    break;
                case 'movies':
                    result.movies = (res.data.results || []).slice(0, 5);
                    break;
                case 'youtube':
                    result.videos = (res.data.items || []).slice(0, 5);
                    break;
            }
        }
        return result;
    }
};
SearchService = __decorate([
    Injectable()
], SearchService);
export { SearchService };
//# sourceMappingURL=search.service.js.map