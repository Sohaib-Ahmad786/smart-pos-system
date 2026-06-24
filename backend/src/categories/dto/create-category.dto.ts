import {
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateCategoryDto {
  @IsString({ message: 'Category name must be a string' })
  @IsNotEmpty({ message: 'Category name is required' })
  @MinLength(2, {
    message: 'Category name must be at least 2 characters long',
  })
  @MaxLength(100, {
    message: 'Category name cannot exceed 100 characters',
  })
  name!: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  @MaxLength(500, {
    message: 'Description cannot exceed 500 characters',
  })
  description?: string;
}
