import { SearchQueryDto } from './dto/search-query.dto.js';
import { SearchService } from './search.service.js';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
    searchAll(query: SearchQueryDto): Promise<import("../common/media.types.js").MediaSearchResponse>;
}
