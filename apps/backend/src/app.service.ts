import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import products from "./data/products.json";
import { Product } from "./types/product.type";

@Injectable()
export class AppService {
  private readonly wishlist = new Set<number>();

  getStoreName(): { name: string } {
    return { name: "The Tech Library" };
  }

  getAllProducts(): Product[] {
    return products;
  }

  addToWishlist(productId: number): Product {
    if (!Number.isInteger(productId)) {
      throw new BadRequestException("Product ID must be an integer");
    }

    const product = products.find((product) => product.id === productId);

    if (!product) {
      throw new NotFoundException("Product not found");
    }

    if (this.wishlist.has(productId)) {
      throw new BadRequestException("Product is already in the wishlist");
    }

    this.wishlist.add(productId);
    return product;
  }
}
