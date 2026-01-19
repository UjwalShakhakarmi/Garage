"use client";

import * as React from "react";
import { SlidersHorizontal, Grid3x3, Rows3, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/custom/ProductCard";
import { FilterSidebar } from "@/components/custom/FilterSidebar";
import { products } from "@/lib/product-data";
import type { FilterOptions, Product } from "@/types/product";
import { cn } from "@/lib/utils";

export default function ProductsPage() {
  const [filters, setFilters] = React.useState<FilterOptions>({
    category: "all",
    priceRange: [0, 1000],
    sortBy: "popular",
    searchQuery: "",
  });

  const [view, setView] = React.useState<"grid" | "list">("grid");
  const [showMobileFilters, setShowMobileFilters] = React.useState(false);
  const [favorites, setFavorites] = React.useState<Set<string>>(new Set());

  // Filter and sort products
  const filteredProducts = React.useMemo(() => {
    let result = [...products];

    // Filter by category
    if (filters.category !== "all") {
      result = result.filter((p) => p.category === filters.category);
    }

    // Filter by price range
    result = result.filter(
      (p) =>
        p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1],
    );

    // Filter by search query
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query),
      );
    }

    // Sort
    switch (filters.sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "name":
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "popular":
        result.sort((a, b) => (b.reviews || 0) - (a.reviews || 0));
        break;
    }

    return result;
  }, [filters]);

  const handleAddToCart = (product: Product) => {
    console.log("Added to cart:", product);
    // Add your cart logic here
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
  };

  const handleResetFilters = () => {
    setFilters({
      category: "all",
      priceRange: [0, 1000],
      sortBy: "popular",
      searchQuery: "",
    });
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[var(--bg-zinc-900)] to-[var(--bg-primary)] border-b border-[var(--border-zinc-700)]">
        <div className="container mx-auto px-4 py-16 lg:py-24">
          <div className="max-w-3xl">
            <Badge className="mb-4">Our Services</Badge>
            <h1 className="text-4xl lg:text-6xl font-normal mb-6">
              Premium Auto
              <span className="text-[var(--primary)]"> Services & Parts</span>
            </h1>
            <p className="text-lg text-[var(--text-secondary)] mb-8">
              Professional automotive services and high-quality parts for your
              vehicle. Expert installation and lifetime support included.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <Package className="w-5 h-5 text-[var(--primary)]" />
                <span>{products.length} Services Available</span>
              </div>
              <div className="flex items-center gap-2 text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-[var(--success)]" />
                <span>Most In Stock</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <div className="sticky top-8">
              <FilterSidebar
                filters={filters}
                onFilterChange={setFilters}
                onReset={handleResetFilters}
              />
            </div>
          </aside>

          {/* Mobile Filters */}
          {showMobileFilters && (
            <FilterSidebar
              filters={filters}
              onFilterChange={setFilters}
              onReset={handleResetFilters}
              isMobile
              onClose={() => setShowMobileFilters(false)}
            />
          )}

          {/* Products Section */}
          <main className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6 p-4 bg-[var(--bg-zinc-900)] rounded-lg border border-[var(--border-zinc-700)]">
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowMobileFilters(true)}
                  className="lg:hidden"
                >
                  <SlidersHorizontal className="w-4 h-4 mr-2" />
                  Filters
                </Button>
                <p className="text-sm text-[var(--text-secondary)]">
                  <span className="font-semibold text-[var(--text-primary)]">
                    {filteredProducts.length}
                  </span>{" "}
                  {filteredProducts.length === 1 ? "service" : "services"} found
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant={view === "grid" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setView("grid")}
                  aria-label="Grid view"
                >
                  <Grid3x3 className="w-4 h-4" />
                </Button>
                <Button
                  variant={view === "list" ? "default" : "ghost"}
                  size="icon"
                  onClick={() => setView("list")}
                  aria-label="List view"
                >
                  <Rows3 className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Products Grid/List */}
            {filteredProducts.length > 0 ? (
              <div
                className={cn(
                  "gap-6",
                  view === "grid"
                    ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3"
                    : "flex flex-col",
                )}
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                    onToggleFavorite={handleToggleFavorite}
                    isFavorite={favorites.has(product.id)}
                    className={view === "list" ? "flex-row" : ""}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
                <div className="w-24 h-24 rounded-full bg-[var(--bg-zinc-900)] flex items-center justify-center mb-6">
                  <Package className="w-12 h-12 text-[var(--text-muted)]" />
                </div>
                <h3 className="text-xl font-semibold mb-2">
                  No services found
                </h3>
                <p className="text-[var(--text-secondary)] mb-6 max-w-md">
                  We couldn&apos;t find any services matching your filters. Try
                  adjusting your search criteria.
                </p>
                <Button onClick={handleResetFilters}>Reset Filters</Button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
