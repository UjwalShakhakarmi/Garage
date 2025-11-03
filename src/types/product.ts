/**
 * Product Types
 *
 * Type definitions for product-related data
 */

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  badge?: "New" | "Sale" | "Popular" | "Premium";
  rating?: number;
  reviews?: number;
  features?: string[];
  inStock: boolean;
}

export type ProductCategory =
  | "all"
  | "engine"
  | "brakes"
  | "suspension"
  | "electrical"
  | "accessories";

export interface FilterOptions {
  category: ProductCategory;
  priceRange: [number, number];
  sortBy: "price-asc" | "price-desc" | "name" | "popular";
  searchQuery: string;
}
