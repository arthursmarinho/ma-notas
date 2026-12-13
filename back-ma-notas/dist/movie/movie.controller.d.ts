import { GetMovieDto } from './dto/get-movie.dto.js';
import { MovieService } from './movie.service.js';
export declare class MovieController {
    private readonly movieService;
    constructor(movieService: MovieService);
    searchMovie(getMovieDto: GetMovieDto): Promise<any>;
    getSeriesById(id: string): Promise<import("../common/media.types.js").MediaDetailResponse>;
    getMovieById(id: string): Promise<import("../common/media.types.js").MediaDetailResponse>;
}
