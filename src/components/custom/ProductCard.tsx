"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Star, ShoppingCart, Heart } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  isFavorite?: boolean;
  className?: string;
}

export function ProductCard({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite = false,
  className,
}: ProductCardProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = React.useState(false);
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleCardClick = () => {
    router.push(`/products/${product.id}`);
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleFavorite?.(product.id);
  };

  const handleAddToCartClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart?.(product);
  };

  return (
    <Card
      className={cn(
        "group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[var(--primary)]/10 hover:border-[var(--primary)]/30 cursor-pointer",
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      {/* Badge */}
      {product.badge && (
        <Badge
          variant={product.badge === "Sale" ? "destructive" : "default"}
          className="absolute top-3 left-3 z-10"
        >
          {product.badge}
        </Badge>
      )}

      {/* Favorite Button */}
      <button
        onClick={handleFavoriteClick}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-[var(--bg-zinc-900)]/80 backdrop-blur-sm hover:bg-[var(--bg-zinc-800)] transition-colors"
        aria-label="Toggle favorite"
      >
        <Heart
          className={cn(
            "w-4 h-4 transition-colors",
            isFavorite
              ? "fill-[var(--error)] text-[var(--error)]"
              : "text-[var(--text-secondary)]",
          )}
        />
      </button>

      {/* Image Container */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--bg-zinc-900)]">
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-br from-[var(--primary)]/10 to-transparent transition-opacity duration-300",
            isHovered ? "opacity-100" : "opacity-0",
          )}
        />
        {/* Placeholder for product image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl opacity-20">🔧</div>
        </div>
      </div>

      <CardContent className="p-4 space-y-3">
        {/* Category */}
        <p className="text-xs uppercase tracking-wider text-[var(--text-muted)]">
          {product.category}
        </p>

        {/* Title */}
        <h3 className="font-semibold text-base line-clamp-2 text-[var(--text-primary)] group-hover:text-[var(--primary)] transition-colors">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-[var(--primary)] text-[var(--primary)]" />
              <span className="text-sm font-medium text-[var(--text-primary)]">
                {product.rating}
              </span>
            </div>
            {product.reviews && (
              <span className="text-xs text-[var(--text-muted)]">
                ({product.reviews} reviews)
              </span>
            )}
          </div>
        )}

        {/* Features */}
        {product.features && product.features.length > 0 && (
          <ul className="space-y-1">
            {product.features.slice(0, 2).map((feature, index) => (
              <li
                key={index}
                className="text-xs text-[var(--text-secondary)] flex items-center gap-2"
              >
                <span className="w-1 h-1 rounded-full bg-[var(--primary)]" />
                {feature}
              </li>
            ))}
          </ul>
        )}
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between gap-3">
        {/* Price */}
        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-light text-[var(--primary)]">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <Badge variant="outline" className="text-xs">
                -{discount}%
              </Badge>
            )}
          </div>
          {product.originalPrice && (
            <span className="text-sm text-[var(--text-muted)] line-through">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Add to Cart Button */}
        <Button
          size="sm"
          onClick={handleAddToCartClick}
          disabled={!product.inStock}
          className="flex-shrink-0"
        >
          <ShoppingCart className="w-4 h-4" />
        </Button>
      </CardFooter>

      {/* Out of Stock Overlay */}
      {!product.inStock && (
        <div className="absolute inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-sm flex items-center justify-center">
          <Badge variant="destructive" className="text-lg px-6 py-2">
            Out of Stock
          </Badge>
        </div>
      )}
    </Card>
  );
}
