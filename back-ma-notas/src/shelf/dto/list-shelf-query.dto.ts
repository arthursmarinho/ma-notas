import { IsEnum, IsOptional } from 'class-validator';
import { ShelfStatus } from '../../common/media.types.js';

export class ListShelfQueryDto {
  @IsOptional()
  @IsEnum(ShelfStatus)
  status?: ShelfStatus;
}
