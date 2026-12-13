import { IsString } from 'class-validator';

export class GetMovieDto {
  @IsString()
  title: string;
}
