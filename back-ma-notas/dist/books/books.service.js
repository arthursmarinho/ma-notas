var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { Injectable } from '@nestjs/common';
let BooksService = class BooksService {
    async searchBook(data) {
        const encodedQuery = encodeURIComponent(data.title);
        const apiKey = process.env.GOOGLE_BOOKS_API_KEY;
        const response = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${encodedQuery}&key=${apiKey}`);
        const fetchResponse = await response.json();
        return fetchResponse;
    }
};
BooksService = __decorate([
    Injectable()
], BooksService);
export { BooksService };
//# sourceMappingURL=books.service.js.map