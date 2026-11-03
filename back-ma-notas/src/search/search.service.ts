import { Injectable } from '@nestjs/common';

@Injectable()
export class SearchService {
  async Search(query: string) {
    const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
    const MOVIE_API_KEY = process.env.THE_MOVIE_DB_API_KEY;

    const encodedQuery = encodeURIComponent(query);

    const [
      tracksResponse,
      albumsResponse,
      moviesResponse,
      booksResponse,
      videosResponse,
    ] = await Promise.all([
      fetch(`https://api.deezer.com/search?q=${encodedQuery}`),
      fetch(`https://api.deezer.com/search/album?q=${encodedQuery}`),
      fetch(
        `https://api.themoviedb.org/3/search/movie?query=${encodedQuery}&language=pt-BR&api_key=${MOVIE_API_KEY}`,
      ),
      fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${GOOGLE_API_KEY}`,
      ),
      fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodedQuery}&key=${GOOGLE_API_KEY}`,
      ),
    ]);

    const tracksData = await tracksResponse.json();
    const albumsData = await albumsResponse.json();
    const booksData = await booksResponse.json();
    const videosData = await videosResponse.json();
    const moviesData = await moviesResponse.json();

    return {
      tracks: (tracksData.data || []).slice(0, 5),
      albums: (albumsData.data || []).slice(0, 5),
      books: (booksData.items || []).slice(0, 5),
      movies: (moviesData.results || []).slice(0, 5),
      videos: (videosData.items || []).slice(0, 5),
    };
  }
}
