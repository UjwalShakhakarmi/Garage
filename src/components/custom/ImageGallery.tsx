"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface ImageGalleryProps {
  images?: string[];
  productName: string;
  className?: string;
}

export function ImageGallery({
  images = [],
  productName,
  className,
}: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [isZoomed, setIsZoomed] = React.useState(false);

  // Generate placeholder images if none provided
  const displayImages =
    images.length > 0
      ? images
      : [
          "/images/products/placeholder-1.jpg",
          "/images/products/placeholder-2.jpg",
          "/images/products/placeholder-3.jpg",
          "/images/products/placeholder-4.jpg",
        ];

  const handlePrevious = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? displayImages.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === displayImages.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div className={cn("space-y-4", className)}>
      {/* Main Image */}
      <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[var(--bg-zinc-900)] border border-[var(--border-zinc-700)]">
        {/* Placeholder Image */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div
            className={cn(
              "transition-transform duration-300",
              isZoomed ? "scale-150" : "scale-100"
            )}
          >
            <div className="text-[10rem] opacity-20">🔧</div>
          </div>
        </div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 to-transparent" />

        {/* Navigation Buttons */}
        {displayImages.length > 1 && (
          <>
            <Button
              variant="secondary"
              size="icon"
              onClick={handlePrevious}
              className="absolute left-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </>
        )}

        {/* Zoom Toggle */}
        <button
          onClick={() => setIsZoomed(!isZoomed)}
          className="absolute bottom-4 right-4 px-3 py-1.5 text-xs bg-[var(--bg-zinc-900)]/80 backdrop-blur-sm rounded-md text-[var(--text-primary)] hover:bg-[var(--bg-zinc-800)] transition-colors"
          aria-label={isZoomed ? "Zoom out" : "Zoom in"}
        >
          {isZoomed ? "Zoom Out" : "Zoom In"}
        </button>

        {/* Image Counter */}
        <div className="absolute bottom-4 left-4 px-3 py-1.5 text-xs bg-[var(--bg-zinc-900)]/80 backdrop-blur-sm rounded-md text-[var(--text-primary)]">
          {selectedIndex + 1} / {displayImages.length}
        </div>
      </div>

      {/* Thumbnail Grid */}
      {displayImages.length > 1 && (
        <div className="grid grid-cols-4 gap-3">
          {displayImages.map((_, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={cn(
                "relative aspect-square rounded-lg overflow-hidden border-2 transition-all",
                selectedIndex === index
                  ? "border-[var(--primary)] ring-2 ring-[var(--primary)]/20"
                  : "border-[var(--border-zinc-700)] hover:border-[var(--primary)]/50"
              )}
              aria-label={`View image ${index + 1}`}
            >
              <div className="absolute inset-0 bg-[var(--bg-zinc-900)] flex items-center justify-center">
                <div className="text-4xl opacity-20">🔧</div>
              </div>
              {selectedIndex === index && (
                <div className="absolute inset-0 bg-[var(--primary)]/10" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
