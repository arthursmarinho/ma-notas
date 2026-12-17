import { Transform, Type } from 'class-transformer';
import {
  IsEnum,
  IsInt,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  MaxLength,
  Min,
} from 'class-validator';
import type { RecommendationCategory } from '../recommendation.types.js';

export const MOOD_MAX_LENGTH = 140;
export const FEEDBACK_MAX_LENGTH = 200;
export const REJECTED_TITLE_MAX_LENGTH = 200;

const normalizeText = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim().replace(/\s+/g, ' ') : value;

enum RecommendationCategoryDto {
  books = 'books',
  movies = 'movies',
  music = 'music',
}

export class RecommendationQueryDto {
  @IsEnum(RecommendationCategoryDto)
  category: RecommendationCategory;

  @Type(() => Number)
  @IsInt()
  @Min(0)
  @Max(23)
  hour: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(-90)
  @Max(90)
  lat?: number;

  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  @Min(-180)
  @Max(180)
  lon?: number;

  @IsOptional()
  @Transform(normalizeText)
  @IsString()
  @MaxLength(MOOD_MAX_LENGTH)
  mood?: string;

  @IsOptional()
  @Transform(normalizeText)
  @IsString()
  @MaxLength(REJECTED_TITLE_MAX_LENGTH)
  rejectedTitle?: string;

  @IsOptional()
  @Transform(normalizeText)
  @IsString()
  @MaxLength(FEEDBACK_MAX_LENGTH)
  feedback?: string;
}
