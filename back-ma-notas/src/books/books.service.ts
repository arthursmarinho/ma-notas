import { Injectable } from '@nestjs/common';
import { GetBookDto } from './dto/get-book.dto.js';

@Injectable()
export class BooksService {
  async searchBook(data: GetBookDto) {
    const encodedQuery = encodeURIComponent(data.title);

    const apiKey = process.env.GOOGLE_BOOKS_API_KEY;

    const response = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${apiKey}`,
    );

    const fetchResponse = await response.json();

    return fetchResponse;
  }
}
