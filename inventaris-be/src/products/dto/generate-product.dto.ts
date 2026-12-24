import { IsString, MaxLength, MinLength } from 'class-validator';

export class GenerateProductDto {
  @IsString()
  @MinLength(3)
  @MaxLength(500)
  prompt: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  categoryName: string;
}
