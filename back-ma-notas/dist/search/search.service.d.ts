export declare class SearchService {
    Search(query: string): Promise<{
        tracks: any;
        albums: any;
        books: any;
        movies: any;
        videos: any;
    }>;
}
