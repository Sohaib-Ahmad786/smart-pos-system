import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  IsUUID,
  MaxLength,
  Min,
  MinLength,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateProductDto {
  @IsString({ message: 'Product name must be a string' })
  @IsNotEmpty({ message: 'Product name is required' })
  @MinLength(2, {
    message: 'Product name must be at least 2 characters long',
  })
  @MaxLength(150, {
    message: 'Product name cannot exceed 150 characters',
  })
  name!: string;

  @IsOptional()
  @IsString({ message: 'Description must be a string' })
  @MaxLength(1000, {
    message: 'Description cannot exceed 1000 characters',
  })
  description?: string;

  @Type(() => Number)
  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'Price must be a valid number' },
  )
  @IsPositive({
    message: 'Price must be greater than 0',
  })
  price!: number;

  @Type(() => Number)
  @IsNumber({}, { message: 'Stock must be a number' })
  @Min(0, {
    message: 'Stock cannot be negative',
  })
  stock!: number;

  @IsOptional()
  @IsString({ message: 'Image must be a string' })
  @MaxLength(500, {
    message: 'Image URL cannot exceed 500 characters',
  })
  image?: string;

  @IsOptional()
  @IsBoolean({
    message: 'isActive must be true or false',
  })
  isActive?: boolean;

  @IsUUID('4', {
    message: 'Category ID must be a valid UUID',
  })
  @IsNotEmpty({
    message: 'Category ID is required',
  })
  categoryId!: string;
}
