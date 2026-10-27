import { Body, Controller, Post } from '@nestjs/common';
import { BooksService } from './books.service.js';
import { GetBookDto } from './dto/get-book.dto.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post('search')
  searchBooks(@Body() getBookDto: GetBookDto) {
    return this.booksService.searchBook(getBookDto);
  }
}
