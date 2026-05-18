import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { AddToCartDto } from './dto/add-to-card.dto';
import { CartService } from './cart.service';

@Controller('cart')
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post('add')
  addToCart(@Body() dto: AddToCartDto) {
    return this.cartService.addToCart(dto.userId, dto.productId);
  }

  @Get(':userId/items')
  getUserItems(@Param('userId') userId: string) {
    return this.cartService.getUserItems(+userId);
  }
}
