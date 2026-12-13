import { Body, Controller, Get, Put, Query } from '@nestjs/common';
import type { JwtPayload } from '../auth/auth.types.js';
import { CurrentUser } from '../auth/decorators/current-user.decorator.js';
import { GetShelfItemQueryDto } from './dto/get-shelf-item-query.dto.js';
import { ListShelfQueryDto } from './dto/list-shelf-query.dto.js';
import { UpsertShelfDto } from './dto/upsert-shelf.dto.js';
import { ShelfService } from './shelf.service.js';

@Controller('shelf')
export class ShelfController {
  constructor(private readonly shelfService: ShelfService) {}

  @Put()
  upsert(
    @CurrentUser() user: JwtPayload,
    @Body() dto: UpsertShelfDto,
  ) {
    return this.shelfService.upsertStatus(user.sub, dto);
  }

  @Get('item')
  getItem(
    @CurrentUser() user: JwtPayload,
    @Query() query: GetShelfItemQueryDto,
  ) {
    return this.shelfService.getForMedia(user.sub, query);
  }

  @Get()
  list(
    @CurrentUser() user: JwtPayload,
    @Query() query: ListShelfQueryDto,
  ) {
    return this.shelfService.listForUser(user.sub, query);
  }
}
