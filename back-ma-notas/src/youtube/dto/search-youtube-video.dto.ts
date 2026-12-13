import { IsString } from 'class-validator';

export class GetYoutubeVideoDto {
  @IsString()
  title: string;
}
