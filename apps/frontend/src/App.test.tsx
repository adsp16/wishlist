import { describe, it, expect, beforeEach, vi } from "vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import App from "./App";

const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    type: "Electronics",
    price: 79.99,
    image: "https://example.com/headphones.jpg",
  },
  {
    id: 2,
    name: "Clean Code",
    type: "Books",
    price: 34.99,
    image: "https://example.com/book.jpg",
  },
];

describe("App", () => {
  const mockFetch = () => {
    globalThis.fetch = vi.fn((input: RequestInfo | URL) => {
      const url = input.toString();

      if (url === "http://localhost:3005/api/store-name") {
        return Promise.resolve({
          json: () => Promise.resolve({ name: "The Tech Library" }),
        });
      }

      if (url === "http://localhost:3005/api/products") {
        return Promise.resolve({
          json: () => Promise.resolve(mockProducts),
        });
      }

      if (url === "http://localhost:3005/api/wishlist") {
        return Promise.resolve({
          json: () => Promise.resolve(mockProducts[0]),
        });
      }

      return Promise.reject(new Error(`Unhandled fetch request: ${url}`));
    }) as unknown as typeof fetch;
  };

  beforeEach(() => {
    vi.restoreAllMocks();
    mockFetch();
  });

  it("fetches and displays the store name in the app bar", async () => {
    render(<App />);

    await waitFor(() => {
      expect(screen.getByText("The Tech Library")).toBeInTheDocument();
    });

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "http://localhost:3005/api/store-name",
    );
  });

  it("fetches and displays the product catalogue", async () => {
    render(<App />);

    expect(await screen.findByText("Wireless Headphones")).toBeInTheDocument();
    expect(screen.getByText("Clean Code")).toBeInTheDocument();
    expect(screen.getByText("Electronics")).toBeInTheDocument();
    expect(screen.getByText("Books")).toBeInTheDocument();
    expect(screen.getByText("£79.99")).toBeInTheDocument();
    expect(screen.getByText("£34.99")).toBeInTheDocument();

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "http://localhost:3005/api/products",
    );
  });

  it("sends the selected product id when adding to the wishlist", async () => {
    render(<App />);

    await screen.findByText("Wireless Headphones");

    fireEvent.click(
      screen.getAllByRole("button", { name: "Add to Wishlist" })[0],
    );

    expect(globalThis.fetch).toHaveBeenCalledWith(
      "http://localhost:3005/api/wishlist",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId: 1 }),
      },
    );
  });
});
