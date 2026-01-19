"use client";

import * as React from "react";
import { Search, X, SlidersHorizontal } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { FilterOptions, ProductCategory } from "@/types/product";
import { categories } from "@/lib/product-data";

interface FilterSidebarProps {
  filters: FilterOptions;
  onFilterChange: (filters: FilterOptions) => void;
  onReset: () => void;
  className?: string;
  isMobile?: boolean;
  onClose?: () => void;
}

export function FilterSidebar({
  filters,
  onFilterChange,
  onReset,
  className,
  isMobile = false,
  onClose,
}: FilterSidebarProps) {
  const handleCategoryChange = (category: ProductCategory) => {
    onFilterChange({ ...filters, category });
  };

  const handleSortChange = (sortBy: FilterOptions["sortBy"]) => {
    onFilterChange({ ...filters, sortBy });
  };

  const handlePriceChange = (min: number, max: number) => {
    onFilterChange({ ...filters, priceRange: [min, max] });
  };

  const handleSearchChange = (searchQuery: string) => {
    onFilterChange({ ...filters, searchQuery });
  };

  const activeFiltersCount =
    (filters.category !== "all" ? 1 : 0) +
    (filters.searchQuery ? 1 : 0) +
    (filters.priceRange[0] !== 0 || filters.priceRange[1] !== 1000 ? 1 : 0);

  return (
    <div
      className={cn(
        "space-y-6",
        isMobile &&
          "fixed inset-0 z-50 bg-[var(--bg-primary)] p-6 overflow-y-auto",
        className,
      )}
    >
      {/* Mobile Header */}
      {isMobile && (
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="w-5 h-5 text-[var(--primary)]" />
            <h2 className="text-xl font-light">Filters</h2>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>
      )}

      {/* Search */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Search Products</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-muted)]" />
            <Input
              placeholder="Search services..."
              value={filters.searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      {/* Categories */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() =>
                handleCategoryChange(category.id as ProductCategory)
              }
              className={cn(
                "w-full flex items-center justify-between p-3 rounded-lg transition-all",
                filters.category === category.id
                  ? "bg-[var(--primary)] text-[var(--bg-primary)]"
                  : "bg-[var(--bg-zinc-900)] hover:bg-[var(--bg-zinc-800)] text-[var(--text-primary)]",
              )}
            >
              <span className="font-medium text-sm">{category.name}</span>
              <Badge
                variant={
                  filters.category === category.id ? "secondary" : "outline"
                }
                className="text-xs"
              >
                {category.count}
              </Badge>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Sort By */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Sort By</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            { value: "popular", label: "Most Popular" },
            { value: "price-asc", label: "Price: Low to High" },
            { value: "price-desc", label: "Price: High to Low" },
            { value: "name", label: "Name: A to Z" },
          ].map((option) => (
            <button
              key={option.value}
              onClick={() =>
                handleSortChange(option.value as FilterOptions["sortBy"])
              }
              className={cn(
                "w-full flex items-center p-3 rounded-lg transition-all text-sm",
                filters.sortBy === option.value
                  ? "bg-[var(--secondary)] text-[var(--text-primary)]"
                  : "bg-[var(--bg-zinc-900)] hover:bg-[var(--bg-zinc-800)] text-[var(--text-primary)]",
              )}
            >
              {option.label}
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Price Range */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="min-price" className="text-xs">
                Min
              </Label>
              <Input
                id="min-price"
                type="number"
                min={0}
                value={filters.priceRange[0]}
                onChange={(e) =>
                  handlePriceChange(
                    Number(e.target.value),
                    filters.priceRange[1],
                  )
                }
                className="text-sm"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="max-price" className="text-xs">
                Max
              </Label>
              <Input
                id="max-price"
                type="number"
                min={0}
                value={filters.priceRange[1]}
                onChange={(e) =>
                  handlePriceChange(
                    filters.priceRange[0],
                    Number(e.target.value),
                  )
                }
                className="text-sm"
              />
            </div>
          </div>
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)]">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </CardContent>
      </Card>

      {/* Reset Filters */}
      <Button
        variant="outline"
        onClick={onReset}
        disabled={activeFiltersCount === 0}
        className="w-full"
      >
        Reset All Filters
        {activeFiltersCount > 0 && (
          <Badge variant="default" className="ml-2">
            {activeFiltersCount}
          </Badge>
        )}
      </Button>
    </div>
  );
}
