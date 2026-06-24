import { IsEnum, IsOptional } from 'class-validator';
import { OrderStatus } from '@prisma/client';

export class UpdateOrderDto {
  @IsOptional()
  @IsEnum(OrderStatus, {
    message: 'Status must be PENDING, COMPLETED, or CANCELLED',
  })
  status?: OrderStatus;
}
