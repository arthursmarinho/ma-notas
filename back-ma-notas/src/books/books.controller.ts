import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { BooksService } from './books.service.js';
import { GetBookDto } from './dto/get-book.dto.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Post('search')
  searchBooks(@Body() getBookDto: GetBookDto) {
    return this.booksService.searchBook(getBookDto);
  }

  @Public()
  @Get(':id')
  getById(@Param('id') id: string) {
    return this.booksService.getById(id);
  }
}
