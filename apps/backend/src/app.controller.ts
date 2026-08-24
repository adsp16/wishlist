import { Body, Controller, Get, Post } from "@nestjs/common";
import { AppService } from "./app.service";
import { Product } from "./types/product.type";

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("store-name")
  getStoreName(): { name: string } {
    return this.appService.getStoreName();
  }

  @Get("products")
  getProducts(): Product[] {
    return this.appService.getAllProducts();
  }

  @Post("wishlist")
  addToWishlist(@Body("productId") productId: number) {
    return this.appService.addToWishlist(productId);
  }
}
