import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
  Matches,
} from 'class-validator';

export class CreateCustomerDto {
  @IsString({ message: 'Customer name must be a string' })
  @IsNotEmpty({ message: 'Customer name is required' })
  @MinLength(3, {
    message: 'Customer name must be at least 3 characters long',
  })
  @MaxLength(100, {
    message: 'Customer name cannot exceed 100 characters',
  })
  name!: string;

  @IsOptional()
  @IsEmail(
    {},
    {
      message: 'Please provide a valid email address',
    },
  )
  email?: string;

  @IsString({ message: 'Phone number must be a string' })
  @IsNotEmpty({ message: 'Phone number is required' })
  @Matches(/^[0-9+\-\s()]+$/, {
    message: 'Please provide a valid phone number',
  })
  @MaxLength(20, {
    message: 'Phone number cannot exceed 20 characters',
  })
  phone!: string;

  @IsOptional()
  @IsString({ message: 'Address must be a string' })
  @MaxLength(255, {
    message: 'Address cannot exceed 255 characters',
  })
  address?: string;
}
