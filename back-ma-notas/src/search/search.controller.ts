import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { SearchService } from './search.service.js';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  SearchAll(
    @Query('q') query: string,
    @Query('categories') categories: string | string[] = ['youtube'],
  ) {
    const categoriesArray = Array.isArray(categories)
      ? categories
      : [categories];
    return this.searchService.Search(query, categoriesArray);
  }
}
