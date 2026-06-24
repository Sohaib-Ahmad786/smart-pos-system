import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateTransactionDto } from './dto/create-transaction.dto';
import { UpdateTransactionDto } from './dto/update-transaction.dto';

@Injectable()
export class TransactionsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createTransactionDto: CreateTransactionDto) {
    const order = await this.prisma.order.findUnique({
      where: {
        id: createTransactionDto.orderId,
      },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    const existingTransaction = await this.prisma.transaction.findUnique({
      where: {
        orderId: createTransactionDto.orderId,
      },
    });

    if (existingTransaction) {
      throw new BadRequestException(
        'Transaction already exists for this order',
      );
    }

    return this.prisma.transaction.create({
      data: {
        orderId: createTransactionDto.orderId,
        amount: order.totalAmount,
        paymentMethod: createTransactionDto.paymentMethod,
        paymentStatus: createTransactionDto.paymentStatus,
      },
      include: {
        order: {
          include: {
            customer: true,
            orderItems: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.transaction.findMany({
      include: {
        order: {
          include: {
            customer: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const transaction = await this.prisma.transaction.findUnique({
      where: {
        id,
      },
      include: {
        order: {
          include: {
            customer: true,
            orderItems: {
              include: {
                product: true,
              },
            },
          },
        },
      },
    });

    if (!transaction) {
      throw new NotFoundException('Transaction not found');
    }

    return transaction;
  }

  async update(id: string, updateTransactionDto: UpdateTransactionDto) {
    await this.findOne(id);

    return this.prisma.transaction.update({
      where: {
        id,
      },
      data: {
        paymentMethod: updateTransactionDto.paymentMethod,
        paymentStatus: updateTransactionDto.paymentStatus,
      },
      include: {
        order: {
          include: {
            customer: true,
          },
        },
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.transaction.delete({
      where: {
        id,
      },
    });
  }
}
