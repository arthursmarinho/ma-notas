import { BooksService } from './books.service.js';
import { GetBookDto } from './dto/get-book.dto.js';
export declare class BooksController {
    private readonly booksService;
    constructor(booksService: BooksService);
    searchBooks(getBookDto: GetBookDto): Promise<any>;
    getById(id: string): Promise<import("../common/media.types.js").MediaDetailResponse>;
}
