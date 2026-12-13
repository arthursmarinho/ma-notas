import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { Public } from '../auth/decorators/public.decorator.js';
import { GetMovieDto } from './dto/get-movie.dto.js';
import { MovieService } from './movie.service.js';

@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}

  @Post('search')
  searchMovie(@Body() getMovieDto: GetMovieDto) {
    return this.movieService.searchMovie(getMovieDto);
  }

  @Public()
  @Get('tv/:id')
  getSeriesById(@Param('id') id: string) {
    return this.movieService.getSeriesById(id);
  }

  @Public()
  @Get(':id')
  getMovieById(@Param('id') id: string) {
    return this.movieService.getMovieById(id);
  }
}
