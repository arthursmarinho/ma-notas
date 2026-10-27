import { IsString } from 'class-validator';

export class GetBookDto {
  @IsString()
  title: string;
}
