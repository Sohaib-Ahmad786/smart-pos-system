import { IsEnum, IsNotEmpty, IsUUID } from 'class-validator';

import { PaymentMethod, PaymentStatus } from '@prisma/client';

export class CreateTransactionDto {
  @IsUUID('4', {
    message: 'Order ID must be a valid UUID',
  })
  @IsNotEmpty({
    message: 'Order ID is required',
  })
  orderId!: string;

  @IsEnum(PaymentMethod, {
    message: 'Payment method must be CASH, CARD, EASYPAISA, or JAZZCASH',
  })
  paymentMethod!: PaymentMethod;

  @IsEnum(PaymentStatus, {
    message: 'Payment status must be PAID, UNPAID, or REFUNDED',
  })
  paymentStatus!: PaymentStatus;
}
