import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';
import { MediaType } from '../../common/media.types.js';

export class CreateReviewDto {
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

  @IsInt()
  @Min(1)
  @Max(5)
  score: number;

  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  body: string;
}
