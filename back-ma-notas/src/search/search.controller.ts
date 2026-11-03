import { Body, Controller, Get, Post, Query } from '@nestjs/common';
import { SearchService } from './search.service.js';

@Controller('search')
export class SearchController {
  constructor(private readonly searchService: SearchService) {}

  @Get()
  SearchAll(@Query('q') query: string) {
    return this.searchService.Search(query);
  }
}
