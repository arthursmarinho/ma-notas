import { SearchService } from './search.service.js';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    SearchAll(query: string, categories?: string | string[]): Promise<Record<string, any>>;
}
