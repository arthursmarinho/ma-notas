import { Body, Controller, Get, Post } from '@nestjs/common';
import { MovieService } from './movie.service.js';
import { GetMovieDto } from './dto/get-movie.dto.js';

@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @Post('search')
  SearchMovie(@Body() GetMovieDto: GetMovieDto) {
    return this.movieService.searchMovie(GetMovieDto);
  }
}
