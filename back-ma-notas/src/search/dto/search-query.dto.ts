import { IsEnum, IsOptional, IsString, MinLength } from 'class-validator';
import type { MediaSearchCategory } from '../../common/media.types.js';

enum SearchCategoryDto {
  books = 'books',
  movies = 'movies',
  music = 'music',
  youtube = 'youtube',
  all = 'all',
}

export class SearchQueryDto {
  @IsString()
  @MinLength(1)
  q: string;

  @IsOptional()
  @IsEnum(SearchCategoryDto)
  type?: MediaSearchCategory;
}
