"use client";

import * as React from "react";
import { Star, ThumbsUp, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
  verified: boolean;
}

interface ProductReviewsProps {
  productId: string;
  averageRating?: number;
  totalReviews?: number;
  className?: string;
}

const mockReviews: Review[] = [
  {
    id: "1",
    author: "John Mitchell",
    rating: 5,
    date: "2024-10-15",
    comment:
      "Exceptional service! The team was professional and thorough. My car runs like new. Highly recommend for anyone looking for quality automotive care.",
    helpful: 24,
    verified: true,
  },
  {
    id: "2",
    author: "Sarah Chen",
    rating: 5,
    date: "2024-10-10",
    comment:
      "Best automotive service I've experienced. Fair pricing, excellent communication, and they finished ahead of schedule. Will definitely return!",
    helpful: 18,
    verified: true,
  },
  {
    id: "3",
    author: "Michael Rodriguez",
    rating: 4,
    date: "2024-10-05",
    comment:
      "Great service overall. Professional team and good quality work. Only minor wait time, but worth it for the quality.",
    helpful: 12,
    verified: true,
  },
  {
    id: "4",
    author: "Emily Watson",
    rating: 5,
    date: "2024-09-28",
    comment:
      "Outstanding! They explained everything clearly and the results exceeded my expectations. The warranty coverage gives me peace of mind.",
    helpful: 31,
    verified: true,
  },
];

export function ProductReviews({
  productId,
  averageRating = 4.8,
  totalReviews = 324,
  className,
}: ProductReviewsProps) {
  const [selectedFilter, setSelectedFilter] = React.useState<"all" | number>(
    "all",
  );

  const ratingDistribution = [
    { stars: 5, count: 256, percentage: 79 },
    { stars: 4, count: 48, percentage: 15 },
    { stars: 3, count: 16, percentage: 5 },
    { stars: 2, count: 3, percentage: 1 },
    { stars: 1, count: 1, percentage: 0 },
  ];

  const filteredReviews =
    selectedFilter === "all"
      ? mockReviews
      : mockReviews.filter((r) => r.rating === selectedFilter);

  return (
    <div className={cn("space-y-8", className)}>
      {/* Rating Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Reviews</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Overall Rating */}
            <div className="flex flex-col items-center justify-center text-center space-y-4">
              <div>
                <div className="text-6xl font-light text-[var(--primary)]">
                  {averageRating}
                </div>
                <div className="flex items-center justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-5 h-5",
                        i < Math.floor(averageRating)
                          ? "fill-[var(--primary)] text-[var(--primary)]"
                          : "text-[var(--text-muted)]",
                      )}
                    />
                  ))}
                </div>
                <p className="text-sm text-[var(--text-secondary)] mt-2">
                  Based on {totalReviews} reviews
                </p>
              </div>
              <Button className="w-full max-w-xs">
                <MessageSquare className="w-4 h-4 mr-2" />
                Write a Review
              </Button>
            </div>

            {/* Rating Distribution */}
            <div className="space-y-3">
              {ratingDistribution.map((item) => (
                <button
                  key={item.stars}
                  onClick={() => setSelectedFilter(item.stars)}
                  className={cn(
                    "w-full flex items-center gap-3 p-2 rounded-lg transition-colors",
                    selectedFilter === item.stars
                      ? "bg-[var(--bg-zinc-800)]"
                      : "hover:bg-[var(--bg-zinc-900)]",
                  )}
                >
                  <div className="flex items-center gap-1 min-w-[80px]">
                    <span className="text-sm font-medium">{item.stars}</span>
                    <Star className="w-4 h-4 fill-[var(--primary)] text-[var(--primary)]" />
                  </div>
                  <div className="flex-1 h-2 bg-[var(--bg-zinc-900)] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[var(--primary)] transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-[var(--text-secondary)] min-w-[50px] text-right">
                    {item.count}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mt-6">
            <Button
              variant={selectedFilter === "all" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedFilter("all")}
            >
              All Reviews
            </Button>
            {ratingDistribution.map((item) => (
              <Button
                key={item.stars}
                variant={selectedFilter === item.stars ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedFilter(item.stars)}
              >
                {item.stars} Stars
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Reviews List */}
      <div className="space-y-4">
        {filteredReviews.map((review) => (
          <Card key={review.id}>
            <CardContent className="pt-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-full bg-[var(--primary)] flex items-center justify-center text-[var(--bg-primary)] font-light">
                      {review.author.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{review.author}</p>
                        {review.verified && (
                          <Badge variant="secondary" className="text-xs">
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-[var(--text-secondary)]">
                        {new Date(review.date).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        "w-4 h-4",
                        i < review.rating
                          ? "fill-[var(--primary)] text-[var(--primary)]"
                          : "text-[var(--text-muted)]",
                      )}
                    />
                  ))}
                </div>
              </div>

              <p className="text-[var(--text-secondary)] mb-4">
                {review.comment}
              </p>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm">
                  <ThumbsUp className="w-4 h-4 mr-2" />
                  Helpful ({review.helpful})
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
