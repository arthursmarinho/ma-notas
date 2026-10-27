import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { GetMovieDto } from './dto/get-movie.dto.js';

@Injectable()
export class MovieService {
  async searchMovie(data: GetMovieDto) {
    const apiKey = process.env.THE_MOVIE_DB_API_KEY;
    const searchTerms = encodeURIComponent(data.title);
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${searchTerms}&language=pt-BR&api_key=${apiKey}`,
    );
    const received = await response.json();

    return received;
  }
}
