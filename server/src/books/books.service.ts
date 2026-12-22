import { Injectable } from '@nestjs/common';
import { Book } from './book.interface';

@Injectable()
export class BooksService {
  private books: Book[] = [
    { id: 1, title: 'Мастер и Маргарита', author: 'Михаил Булгаков' },
  ];
  private nextId = 2;

  findAll(): Book[] {
    return this.books;
  }

  create(title: string, author: string): Book {
    const book: Book = {
      id: this.nextId++,
      title: title.trim(),
      author: author.trim(),
    };
    this.books.push(book);
    return book;
  }
}