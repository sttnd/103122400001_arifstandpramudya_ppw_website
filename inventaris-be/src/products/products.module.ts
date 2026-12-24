import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';
import { GeminiProductService } from './gemini-product.service.js';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService, GeminiProductService],
})
export class ProductsModule {}
