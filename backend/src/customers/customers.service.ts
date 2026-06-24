import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';

import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';

@Injectable()
export class CustomersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createCustomerDto: CreateCustomerDto) {
    const existingPhone = await this.prisma.customer.findUnique({
      where: {
        phone: createCustomerDto.phone,
      },
    });

    if (existingPhone) {
      throw new BadRequestException(
        'Customer with this phone number already exists',
      );
    }

    if (createCustomerDto.email) {
      const existingEmail = await this.prisma.customer.findUnique({
        where: {
          email: createCustomerDto.email,
        },
      });

      if (existingEmail) {
        throw new BadRequestException(
          'Customer with this email already exists',
        );
      }
    }

    return this.prisma.customer.create({
      data: createCustomerDto,
    });
  }

  async findAll() {
    return this.prisma.customer.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    const customer = await this.prisma.customer.findUnique({
      where: {
        id,
      },
    });

    if (!customer) {
      throw new NotFoundException('Customer not found');
    }

    return customer;
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    await this.findOne(id);

    if (updateCustomerDto.phone) {
      const existingPhone = await this.prisma.customer.findUnique({
        where: {
          phone: updateCustomerDto.phone,
        },
      });

      if (existingPhone && existingPhone.id !== id) {
        throw new BadRequestException('Phone number already exists');
      }
    }

    if (updateCustomerDto.email) {
      const existingEmail = await this.prisma.customer.findUnique({
        where: {
          email: updateCustomerDto.email,
        },
      });

      if (existingEmail && existingEmail.id !== id) {
        throw new BadRequestException('Email already exists');
      }
    }

    return this.prisma.customer.update({
      where: {
        id,
      },
      data: updateCustomerDto,
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    return this.prisma.customer.delete({
      where: {
        id,
      },
    });
  }
}
