import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateProductDto } from './dto/create-product.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  getAllProducts() {
    return [
      {
        name: 'Iphone',
        price: 1000,
      },
      {
        name: 'Samsung',
        price: 1000,
      },
      {
        name: 'Xiaomi',
        price: 500,
      },
    ];
  }

  async createProduct(dto: CreateProductDto) {
    return this.prisma.product.create({
      data: dto,
    });
  }

  deleteProduct(id: number) {
    return `Product with id ${id} has been deleted`;
  }

  async getProduct(id: number) {
    const product = await this.prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    return product;
  }
}
