import { IsEnum, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { MediaType } from '../../common/media.types.js';

export class ListReviewsQueryDto {
  @IsOptional()
  @IsEnum(MediaType)
  type?: MediaType;

  @IsOptional()
  @IsString()
  @MinLength(1)
  @MaxLength(255)
  externalId?: string;
}
