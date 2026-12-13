import { vi } from 'vitest';

function jsonResponse(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? 'OK' : 'Error',
    json: async () => body,
  } as Response;
}

export function installExternalApiMocks() {
  const fetchMock = vi.fn(async (input: RequestInfo | URL) => {
    const url = String(input);

    if (url.includes('googleapis.com/books/v1/volumes?')) {
      return jsonResponse({
        items: [
          {
            id: 'book-dune',
            volumeInfo: {
              title: 'Duna',
              authors: ['Frank Herbert'],
              description: 'Sci-fi epic',
              publishedDate: '1965',
              averageRating: 4.5,
              imageLinks: { thumbnail: 'http://covers.example/dune.jpg' },
            },
          },
        ],
      });
    }

    if (url.includes('googleapis.com/books/v1/volumes/')) {
      const id = url.split('/volumes/')[1]?.split('?')[0] ?? '';
      if (id === 'missing-book') {
        return jsonResponse({}, 404);
      }

      return jsonResponse({
        id,
        volumeInfo: {
          title: 'Duna',
          authors: ['Frank Herbert'],
          description: 'Sci-fi epic',
          publishedDate: '1965',
          averageRating: 4.5,
          imageLinks: { thumbnail: 'http://covers.example/dune.jpg' },
        },
      });
    }

    if (url.includes('api.themoviedb.org/3/search/movie')) {
      return jsonResponse({
        results: [
          {
            id: 101,
            title: 'Dune',
            overview: 'Arrakis',
            poster_path: '/dune.jpg',
            release_date: '2021-10-22',
            vote_average: 8.1,
          },
        ],
      });
    }

    if (url.includes('api.themoviedb.org/3/search/tv')) {
      return jsonResponse({
        results: [
          {
            id: 202,
            name: 'Dune: Prophecy',
            overview: 'Prequel',
            poster_path: '/prophecy.jpg',
            first_air_date: '2024-11-17',
            vote_average: 7.2,
          },
        ],
      });
    }

    if (url.includes('api.themoviedb.org/3/movie/')) {
      return jsonResponse({
        id: 101,
        title: 'Dune',
        overview: 'Arrakis',
        poster_path: '/dune.jpg',
        release_date: '2021-10-22',
        vote_average: 8.1,
        credits: { crew: [{ job: 'Director', name: 'Denis Villeneuve' }] },
      });
    }

    if (url.includes('api.themoviedb.org/3/tv/')) {
      return jsonResponse({
        id: 202,
        name: 'Dune: Prophecy',
        overview: 'Prequel',
        poster_path: '/prophecy.jpg',
        first_air_date: '2024-11-17',
        vote_average: 7.2,
        created_by: [{ name: 'Diane Ademu-John' }],
      });
    }

    if (url.includes('api.deezer.com/search/album')) {
      return jsonResponse({
        data: [
          {
            id: 303,
            title: 'Dune Soundtrack',
            cover_medium: 'https://covers.example/ost.jpg',
            artist: { name: 'Hans Zimmer' },
            release_date: '2021-09-17',
          },
        ],
      });
    }

    if (url.includes('api.deezer.com/search?')) {
      return jsonResponse({
        data: [
          {
            id: 404,
            title: 'Paul Atreides',
            artist: { name: 'Hans Zimmer' },
            album: { cover_medium: 'https://covers.example/ost.jpg' },
            release_date: '2021-09-17',
          },
        ],
      });
    }

    if (url.includes('api.deezer.com/track/')) {
      return jsonResponse({
        id: 404,
        title: 'Paul Atreides',
        artist: { name: 'Hans Zimmer' },
        album: {
          title: 'Dune Soundtrack',
          cover_medium: 'https://covers.example/ost.jpg',
        },
        release_date: '2021-09-17',
      });
    }

    if (url.includes('api.deezer.com/album/')) {
      return jsonResponse({
        id: 303,
        title: 'Dune Soundtrack',
        cover_medium: 'https://covers.example/ost.jpg',
        artist: { name: 'Hans Zimmer' },
        release_date: '2021-09-17',
        label: 'WaterTower',
      });
    }

    if (url.includes('googleapis.com/youtube/v3/search')) {
      return jsonResponse({
        items: [
          {
            id: { videoId: 'yt-dune' },
            snippet: {
              title: 'Dune Trailer',
              description: 'Official trailer',
              channelTitle: 'Warner Bros.',
              publishedAt: '2021-07-22T00:00:00Z',
              thumbnails: { medium: { url: 'https://img.youtube.com/yt.jpg' } },
            },
          },
        ],
      });
    }

    if (url.includes('googleapis.com/youtube/v3/videos')) {
      return jsonResponse({
        items: [
          {
            id: 'yt-dune',
            snippet: {
              title: 'Dune Trailer',
              description: 'Official trailer',
              channelTitle: 'Warner Bros.',
              publishedAt: '2021-07-22T00:00:00Z',
              thumbnails: { high: { url: 'https://img.youtube.com/yt.jpg' } },
            },
            statistics: { viewCount: '1000' },
          },
        ],
      });
    }

    return jsonResponse({ error: `Unmocked URL: ${url}` }, 500);
  });

  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}
