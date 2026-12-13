import { MediaType } from '../common/media.types.js';
import {
  normalizeAlbums,
  normalizeBooks,
  normalizeMovies,
  normalizeSeries,
  normalizeTracks,
  normalizeYoutube,
} from './search.normalizers.js';

describe('search.normalizers', () => {
  it('maps Google Books volumes and upgrades cover URLs to https', () => {
    const items = normalizeBooks(
      [
        {
          id: 'abc',
          volumeInfo: {
            title: 'Duna',
            authors: ['Frank Herbert'],
            publishedDate: '1965',
            averageRating: 4.5,
            imageLinks: { thumbnail: 'http://covers.example/dune.jpg' },
          },
        },
        { volumeInfo: { title: 'No id' } },
      ],
      5,
    );

    expect(items).toEqual([
      {
        type: MediaType.BOOK,
        externalId: 'abc',
        title: 'Duna',
        description: null,
        imageUrl: 'https://covers.example/dune.jpg',
        creator: 'Frank Herbert',
        releaseDate: '1965',
        externalRating: 4.5,
      },
    ]);
  });

  it('respects the result limit', () => {
    const volumes = Array.from({ length: 8 }, (_, index) => ({
      id: `id-${index}`,
      volumeInfo: { title: `Book ${index}` },
    }));

    expect(normalizeBooks(volumes, 5)).toHaveLength(5);
  });

  it('maps TMDb movies and series', () => {
    expect(
      normalizeMovies(
        [
          {
            id: 1,
            title: 'Dune',
            overview: 'Arrakis',
            poster_path: '/dune.jpg',
            release_date: '2021-10-22',
            vote_average: 8,
          },
        ],
        5,
      )[0],
    ).toMatchObject({
      type: MediaType.MOVIE,
      externalId: '1',
      imageUrl: 'https://image.tmdb.org/t/p/w500/dune.jpg',
    });

    expect(
      normalizeSeries([{ id: 2, name: 'Foundation' }], 5)[0],
    ).toMatchObject({
      type: MediaType.SERIES,
      externalId: '2',
      title: 'Foundation',
    });
  });

  it('maps Deezer tracks and albums', () => {
    expect(
      normalizeTracks(
        [
          {
            id: 9,
            title: 'Track',
            artist: { name: 'Artist' },
            album: { cover_medium: 'https://cover.jpg' },
          },
        ],
        5,
      )[0],
    ).toMatchObject({
      type: MediaType.MUSIC_TRACK,
      creator: 'Artist',
    });

    expect(
      normalizeAlbums([{ id: 8, title: 'Album', artist: { name: 'Band' } }], 5)[0],
    ).toMatchObject({
      type: MediaType.MUSIC_ALBUM,
      title: 'Album',
    });
  });

  it('maps YouTube search items and skips entries without videoId', () => {
    const items = normalizeYoutube(
      [
        { id: {}, snippet: { title: 'No video' } },
        {
          id: { videoId: 'xyz' },
          snippet: {
            title: 'Trailer',
            channelTitle: 'Studio',
            thumbnails: { medium: { url: 'https://img' } },
          },
        },
      ],
      5,
    );

    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({
      type: MediaType.YOUTUBE,
      externalId: 'xyz',
      creator: 'Studio',
    });
  });
});
