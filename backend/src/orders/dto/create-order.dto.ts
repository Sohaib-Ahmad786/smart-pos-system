import {
  ArrayMinSize,
  IsArray,
  IsInt,
  IsNotEmpty,
  IsUUID,
  Min,
  ValidateNested,
} from 'class-validator';

import { Type } from 'class-transformer';

export class CreateOrderItemDto {
  @IsUUID('4', {
    message: 'Product ID must be a valid UUID',
  })
  @IsNotEmpty({
    message: 'Product ID is required',
  })
  productId!: string;

  @IsInt({
    message: 'Quantity must be an integer',
  })
  @Min(1, {
    message: 'Quantity must be at least 1',
  })
  quantity!: number;
}

export class CreateOrderDto {
  @IsUUID('4', {
    message: 'Customer ID must be a valid UUID',
  })
  @IsNotEmpty({
    message: 'Customer ID is required',
  })
  customerId!: string;

  @IsArray({
    message: 'Items must be an array',
  })
  @ArrayMinSize(1, {
    message: 'Order must contain at least one item',
  })
  @ValidateNested({ each: true })
  @Type(() => CreateOrderItemDto)
  items!: CreateOrderItemDto[];
}
