import { SearchService } from './search.service.js';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    SearchAll(query: string): Promise<{
        tracks: any;
        albums: any;
        books: any;
        movies: any;
        videos: any;
    }>;
}
