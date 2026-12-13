import { IsEnum, IsString, MaxLength, MinLength } from 'class-validator';
import { MediaType } from '../../common/media.types.js';

export class GetShelfItemQueryDto {
  @IsEnum(MediaType)
  type: MediaType;

  @IsString()
  @MinLength(1)
  @MaxLength(255)
  externalId: string;
}
