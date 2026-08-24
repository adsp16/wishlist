import { Test, TestingModule } from "@nestjs/testing";
import { AppService } from "./app.service";
import { Product } from "./types/product.type";
import { describe, it, expect, beforeEach } from "vitest";
import { BadRequestException, NotFoundException } from "@nestjs/common";

describe("AppService", () => {
  let service: AppService;

  const expectValidProduct = (product: Product) => {
    expect(typeof product.id).toBe("number");
    expect(product.id).toBeGreaterThan(0);
    expect(typeof product.name).toBe("string");
    expect(product.name.length).toBeGreaterThan(0);
    expect(typeof product.type).toBe("string");
    expect(product.type.length).toBeGreaterThan(0);
    expect(typeof product.price).toBe("number");
    expect(product.price).toBeGreaterThan(0);
    expect(typeof product.image).toBe("string");
    expect(product.image.length).toBeGreaterThan(0);
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [AppService],
    }).compile();

    service = module.get<AppService>(AppService);
  });

  it("should be defined", () => {
    expect(service).toBeDefined();
  });

  describe("getStoreName", () => {
    it('should return "The Tech Library"', () => {
      const result = service.getStoreName();
      expect(result).toEqual({ name: "The Tech Library" });
    });
  });

  describe("getAllProducts", () => {
    it("should return the product catalogue", () => {
      const result = service.getAllProducts();

      expect(result).toHaveLength(10);
      result.forEach(expectValidProduct);
    });
  });

  describe("addToWishlist", () => {
    it("should return an existing product", () => {
      const addedProduct = service.addToWishlist(1);

      expect(addedProduct).toEqual(
        expect.objectContaining({
          id: 1,
          name: "Wireless Headphones",
        }),
      );
    });

    it("should reject duplicate products", () => {
      service.addToWishlist(1);

      expect(() => service.addToWishlist(1)).toThrow(BadRequestException);
      expect(() => service.addToWishlist(1)).toThrow(
        "Product is already in the wishlist",
      );
    });

    it("should reject product ids that are not integers", () => {
      expect(() => service.addToWishlist(1.5)).toThrow(BadRequestException);
      expect(() => service.addToWishlist(1.5)).toThrow(
        "Product ID must be an integer",
      );
    });

    it("should reject product ids that do not exist", () => {
      expect(() => service.addToWishlist(999)).toThrow(NotFoundException);
    });
  });
});
