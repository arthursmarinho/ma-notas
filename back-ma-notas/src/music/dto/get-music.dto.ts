import { IsString } from 'class-validator';

export class GetMusicDto {
  @IsString()
  title: string;
}
