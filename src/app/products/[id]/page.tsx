"use client";

import * as React from "react";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Star,
  ShoppingCart,
  Heart,
  Share2,
  Shield,
  Clock,
  CheckCircle2,
  Truck,
  Phone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ImageGallery } from "@/components/custom/ImageGallery";
import { ProductReviews } from "@/components/custom/ProductReviews";
import { RelatedProducts } from "@/components/custom/RelatedProducts";
import { products } from "@/lib/product-data";
import { cn } from "@/lib/utils";

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const productId = params.id as string;

  const [quantity, setQuantity] = React.useState(1);
  const [isFavorite, setIsFavorite] = React.useState(false);
  const [selectedTab, setSelectedTab] = React.useState<
    "details" | "features" | "warranty"
  >("details");

  // Find the product
  const product = products.find((p) => p.id === productId);

  // Redirect if product not found
  React.useEffect(() => {
    if (!product) {
      router.push("/products");
    }
  }, [product, router]);

  if (!product) {
    return null;
  }

  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) * 100,
      )
    : 0;

  const handleAddToCart = () => {
    console.log("Added to cart:", { product, quantity });
    // Add your cart logic here
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.name,
        text: product.description,
        url: window.location.href,
      });
    }
  };

  return (
    <div className="min-h-screen bg-[var(--bg-primary)]">
      {/* Breadcrumb Navigation */}
      <div className="border-b border-[var(--border-zinc-700)] bg-[var(--bg-zinc-900)]">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => router.push("/products")}
            className="gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Services
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Left Column - Image Gallery */}
          <div className="group">
            <ImageGallery productName={product.name} />
          </div>

          {/* Right Column - Product Info */}
          <div className="space-y-6">
            {/* Category & Badge */}
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="capitalize">
                {product.category}
              </Badge>
              {product.badge && (
                <Badge
                  variant={product.badge === "Sale" ? "destructive" : "default"}
                >
                  {product.badge}
                </Badge>
              )}
            </div>

            {/* Title */}
            <div>
              <h1 className="text-4xl font-light mb-3">{product.name}</h1>
              <p className="text-lg text-[var(--text-secondary)]">
                {product.description}
              </p>
            </div>

            {/* Rating */}
            {product.rating && (
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < Math.floor(product.rating!)
                            ? "fill-[var(--primary)] text-[var(--primary)]"
                            : "text-[var(--text-muted)]",
                        )}
                      />
                    ))}
                  </div>
                  <span className="font-semibold text-lg">
                    {product.rating}
                  </span>
                </div>
                {product.reviews && (
                  <a
                    href="#reviews"
                    className="text-sm text-[var(--primary)] hover:underline"
                  >
                    ({product.reviews} reviews)
                  </a>
                )}
              </div>
            )}

            {/* Price */}
            <div className="flex items-end gap-4 py-4 border-y border-[var(--border-zinc-700)]">
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-light text-[var(--primary)]">
                  ${product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-2xl text-[var(--text-muted)] line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              {discount > 0 && (
                <Badge variant="destructive" className="text-lg px-3 py-1">
                  Save {discount}%
                </Badge>
              )}
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <CheckCircle2 className="w-5 h-5 text-[var(--success)]" />
                  <span className="text-[var(--success)] font-medium">
                    In Stock - Ready to Schedule
                  </span>
                </>
              ) : (
                <>
                  <Clock className="w-5 h-5 text-[var(--warning)]" />
                  <span className="text-[var(--warning)] font-medium">
                    Out of Stock
                  </span>
                </>
              )}
            </div>

            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <label className="font-medium">Quantity:</label>
              <div className="flex items-center border border-[var(--border-zinc-700)] rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-[var(--bg-zinc-800)] transition-colors"
                  disabled={!product.inStock}
                >
                  -
                </button>
                <span className="px-6 py-2 border-x border-[var(--border-zinc-700)] min-w-[60px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-[var(--bg-zinc-800)] transition-colors"
                  disabled={!product.inStock}
                >
                  +
                </button>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                size="lg"
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className="flex-1"
              >
                <ShoppingCart className="w-5 h-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsFavorite(!isFavorite)}
                className={cn(
                  isFavorite && "border-[var(--error)] text-[var(--error)]",
                )}
              >
                <Heart
                  className={cn("w-5 h-5", isFavorite && "fill-[var(--error)]")}
                />
              </Button>
              <Button size="lg" variant="outline" onClick={handleShare}>
                <Share2 className="w-5 h-5" />
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="flex items-center gap-3 p-4 bg-[var(--bg-zinc-900)] rounded-lg">
                <Shield className="w-6 h-6 text-[var(--primary)]" />
                <div>
                  <p className="font-medium text-sm">Warranty Included</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Up to 3 years
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-[var(--bg-zinc-900)] rounded-lg">
                <Truck className="w-6 h-6 text-[var(--primary)]" />
                <div>
                  <p className="font-medium text-sm">Free Pickup</p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Within 10 miles
                  </p>
                </div>
              </div>
            </div>

            {/* Contact CTA */}
            <Card className="bg-gradient-to-br from-[var(--primary)]/10 to-transparent border-[var(--primary)]/20">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[var(--primary)] flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[var(--bg-primary)]" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-1">
                      Need help? Call our experts
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      Get personalized advice from our team
                    </p>
                  </div>
                  <Button variant="secondary">Call Now</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs Section */}
        <div className="mb-12">
          <div className="border-b border-[var(--border-zinc-700)] mb-8">
            <div className="flex gap-8">
              {[
                { id: "details", label: "Service Details" },
                { id: "features", label: "What's Included" },
                { id: "warranty", label: "Warranty Info" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setSelectedTab(tab.id as typeof selectedTab)}
                  className={cn(
                    "pb-4 px-2 font-medium transition-colors relative",
                    selectedTab === tab.id
                      ? "text-[var(--primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {tab.label}
                  {selectedTab === tab.id && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--primary)]" />
                  )}
                </button>
              ))}
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>
                {selectedTab === "details" && "Service Details"}
                {selectedTab === "features" && "What's Included"}
                {selectedTab === "warranty" && "Warranty Information"}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedTab === "details" && (
                <div className="prose prose-invert max-w-none">
                  <p className="text-[var(--text-secondary)]">
                    {product.description}
                  </p>
                  <p className="text-[var(--text-secondary)] mt-4">
                    Our professional technicians use only the highest quality
                    parts and materials to ensure your vehicle receives the best
                    care possible. This service includes a comprehensive
                    inspection and detailed report of your vehicle&apos;s
                    condition.
                  </p>
                </div>
              )}
              {selectedTab === "features" && product.features && (
                <ul className="space-y-3">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[var(--primary)] flex-shrink-0 mt-0.5" />
                      <span className="text-[var(--text-secondary)]">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              {selectedTab === "warranty" && (
                <div className="space-y-4">
                  <p className="text-[var(--text-secondary)]">
                    We stand behind our work with comprehensive warranty
                    coverage. All services include:
                  </p>
                  <ul className="space-y-3">
                    {[
                      "Parts warranty: Up to 3 years or 36,000 miles",
                      "Labor warranty: 12 months or 12,000 miles",
                      "24/7 roadside assistance included",
                      "Free re-inspection within warranty period",
                      "Transferable to new vehicle owner",
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <Shield className="w-5 h-5 text-[var(--primary)] flex-shrink-0 mt-0.5" />
                        <span className="text-[var(--text-secondary)]">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Reviews Section */}
        <div id="reviews" className="mb-12">
          <ProductReviews
            productId={product.id}
            averageRating={product.rating}
            totalReviews={product.reviews}
          />
        </div>

        {/* Related Products */}
        <RelatedProducts
          currentProductId={product.id}
          category={product.category}
          products={products}
          onAddToCart={(prod) => console.log("Added related product:", prod)}
        />
      </div>
    </div>
  );
}
