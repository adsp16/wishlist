import { Test, TestingModule } from "@nestjs/testing";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { describe, it, expect, beforeEach } from "vitest";
import { Product } from "./types/product.type";
import { BadRequestException, NotFoundException } from "@nestjs/common";

describe("AppController", () => {
  let controller: AppController;

  const expectValidProduct = (product: Product) => {
    expect(product).toEqual({
      id: expect.any(Number),
      name: expect.any(String),
      type: expect.any(String),
      price: expect.any(Number),
      image: expect.any(String),
    });
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AppController],
      providers: [AppService],
    }).compile();

    controller = module.get<AppController>(AppController);
  });

  it("should be defined", () => {
    expect(controller).toBeDefined();
  });

  describe("getStoreName", () => {
    it("should return the store name", () => {
      const result = controller.getStoreName();
      expect(result).toEqual({ name: "The Tech Library" });
    });
  });

  describe("getProducts", () => {
    it("should return products for the frontend catalogue", () => {
      const result = controller.getProducts();

      expect(result).toHaveLength(10);
      result.forEach(expectValidProduct);
      expect(result).toEqual(
        expect.arrayContaining([
          expect.objectContaining({ name: "Wireless Headphones" }),
        ]),
      );
    });
  });

  describe("addToWishlist", () => {
    it("should return the added product", () => {
      const addedProduct = controller.addToWishlist(1);

      expect(addedProduct).toEqual(
        expect.objectContaining({
          id: 1,
          name: "Wireless Headphones",
        }),
      );
    });

    it("should surface an error when the product does not exist", () => {
      expect(() => controller.addToWishlist(999)).toThrow(NotFoundException);
    });

    it("should surface an error when the product is already in the wishlist", () => {
      controller.addToWishlist(1);

      expect(() => controller.addToWishlist(1)).toThrow(BadRequestException);
      expect(() => controller.addToWishlist(1)).toThrow(
        "Product is already in the wishlist",
      );
    });
  });
});
