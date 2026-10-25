import { MovieService } from './movie.service.js';
import { GetMovieDto } from './dto/get-movie.dto.js';
export declare class MovieController {
    private readonly movieService;
    constructor(movieService: MovieService);
    SearchMovie(GetMovieDto: GetMovieDto): Promise<any>;
}
