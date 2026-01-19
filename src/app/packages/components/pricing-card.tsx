"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";

interface PricingCardProps {
  title: string;
  badge?: string;
  price: string;
  description: string;
  isPopular?: boolean;
}

export default function PricingCard({
  title,
  badge,
  price,
  description,
  isPopular = false,
}: PricingCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;

    const handleMouseEnter = () => {
      gsap.to(card, {
        y: -10,
        boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    const handleMouseLeave = () => {
      gsap.to(card, {
        y: 0,
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)",
        duration: 0.3,
        ease: "power2.out",
      });
    };

    card.addEventListener("mouseenter", handleMouseEnter);
    card.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      card.removeEventListener("mouseenter", handleMouseEnter);
      card.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cardRef}
      className={`pricing-card rounded-2xl overflow-hidden transition-shadow ${
        isPopular
          ? "bg-[var(--bg-zinc-900)] border-2 border-[var(--secondary)]"
          : "bg-[var(--bg-zinc-900)] border border-[var(--border-zinc-700)]"
      }`}
    >
      {/* Badge */}
      {badge && isPopular && (
        <div className="bg-[var(--secondary)] text-[var(--button-text-secondary)] py-3 px-6 text-center font-semibold">
          {badge}
        </div>
      )}

      {/* Content */}
      <div className="p-8">
        <h3 className="text-2xl font-light text-[var(--text-primary)] mb-4">
          {title}
        </h3>

        <p className="text-[var(--text-secondary)] text-sm mb-6 line-clamp-2">
          {description}
        </p>

        <div className="mb-8">
          <span className="text-4xl font-light text-[var(--text-primary)]">
            {price}
          </span>
        </div>

        <button
          className={`w-full py-3 px-6 rounded-lg font-semibold transition-all ${
            isPopular
              ? "bg-[var(--secondary)] text-[var(--button-text-secondary)] hover:bg-[var(--secondary-hover)]"
              : "bg-[var(--secondary)] text-[var(--button-text-secondary)] hover:bg-[var(--secondary-hover)]"
          }`}
        >
          Get Subscribed
        </button>
      </div>
    </div>
  );
}
