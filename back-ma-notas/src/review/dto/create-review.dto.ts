import { IsInt, IsString } from 'class-validator';

export class CreateReviewDto {
  @IsString()
  title: string;

  @IsString()
  score: string;

  @IsString()
  review: string;

  @IsInt()
  userId: number;
}
