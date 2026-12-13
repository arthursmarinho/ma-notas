import {
  IsEnum,
  IsNumber,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { MediaType, ShelfStatus } from '../../common/media.types.js';

export class UpsertShelfDto {
  @IsEnum(MediaType)
  type: MediaType;

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  externalId: string;

  @IsString()
  @MinLength(1)
  @MaxLength(500)
  title: string;

  @IsOptional()
  @IsString()
  description?: string | null;

  @IsOptional()
  @IsString()
  imageUrl?: string | null;

  @IsOptional()
  @IsString()
  creator?: string | null;

  @IsOptional()
  @IsString()
  releaseDate?: string | null;

  @IsOptional()
  @IsNumber()
  externalRating?: number | null;

  @IsEnum(ShelfStatus)
  status: ShelfStatus;
}
