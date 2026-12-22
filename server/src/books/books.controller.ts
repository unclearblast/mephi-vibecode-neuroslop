import { Body, Controller, Get, Post, BadRequestException } from '@nestjs/common';
import { BooksService } from './books.service';
import { Book } from './book.interface';

interface CreateBookBody {
  title?: string;
  author?: string;
}

@Controller('items')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body() body: CreateBookBody): Book {
    const title = (body.title ?? '').trim();
    const author = (body.author ?? '').trim();
    if (!title || !author) {
      throw new BadRequestException('Поля title и author обязательны и не могут быть пустыми');
    }
    return this.booksService.create(title, author);
  }
}